const { supabase } = require('../config/supabase');
const { success, error } = require('../utils/response');
const { sendOrderConfirmation } = require('../services/smsService');
const { sendOrderConfirmationEmail } = require('../services/emailService');

// POST /api/orders
async function create(req, res, next) {
    try {
        const { items, delivery_address, delivery_lat, delivery_lng, payment_method, notes } = req.body;

        if (!items || !Array.isArray(items) || items.length === 0) {
            return error(res, 'Order must have at least one item');
        }
        if (!delivery_address) {
            return error(res, 'Delivery address is required');
        }
        if (!['paystack', 'credit'].includes(payment_method)) {
            return error(res, 'Invalid payment method');
        }

        // Fetch products and validate stock
        const productIds = items.map(i => i.product_id);
        const { data: products, error: prodError } = await supabase
            .from('products')
            .select('id, name, price, stock')
            .in('id', productIds)
            .eq('is_active', true);

        if (prodError || !products) {
            return error(res, 'Failed to verify products', 500);
        }

        // Validate all products exist
        const productMap = new Map(products.map(p => [p.id, p]));
        for (const item of items) {
            const product = productMap.get(item.product_id);
            if (!product) {
                return error(res, `Product ${item.product_id} not found`);
            }
            if (product.stock < item.quantity) {
                return error(res, `Insufficient stock for ${product.name}. Available: ${product.stock}`);
            }
        }

        // Calculate total
        let totalAmount = 0;
        const orderItems = items.map(item => {
            const product = productMap.get(item.product_id);
            const lineTotal = product.price * item.quantity;
            totalAmount += lineTotal;
            return {
                product_id: item.product_id,
                quantity: item.quantity,
                unit_price: product.price
            };
        });

        // If credit, check credit limit
        if (payment_method === 'credit') {
            const { data: user } = await supabase
                .from('users')
                .select('credit_limit')
                .eq('id', req.user.id)
                .single();

            // Get existing credit balance
            const { data: existingCredits } = await supabase
                .from('credits')
                .select('balance_remaining')
                .eq('user_id', req.user.id)
                .in('status', ['active', 'overdue']);

            const usedCredit = (existingCredits || []).reduce((sum, c) => sum + Number(c.balance_remaining), 0);
            const availableCredit = Number(user.credit_limit) - usedCredit;

            if (totalAmount > availableCredit) {
                return error(res, `Insufficient credit. Available: ₦${availableCredit.toFixed(2)}`);
            }
        }

        // Create order
        const { data: order, error: orderError } = await supabase
            .from('orders')
            .insert({
                user_id: req.user.id,
                total_amount: totalAmount,
                payment_method,
                payment_status: payment_method === 'credit' ? 'paid' : 'pending',
                delivery_address,
                delivery_lat,
                delivery_lng,
                notes
            })
            .select()
            .single();

        if (orderError) return error(res, 'Failed to create order', 500);

        // Create order items
        const itemsWithOrderId = orderItems.map(item => ({
            ...item,
            order_id: order.id
        }));

        await supabase.from('order_items').insert(itemsWithOrderId);

        // Decrement stock
        for (const item of items) {
            const product = productMap.get(item.product_id);
            await supabase
                .from('products')
                .update({ stock: product.stock - item.quantity })
                .eq('id', item.product_id);
        }

        // If credit payment, create credit record
        if (payment_method === 'credit') {
            const dueDate = new Date();
            dueDate.setDate(dueDate.getDate() + 30); // 30-day payment term

            await supabase.from('credits').insert({
                user_id: req.user.id,
                order_id: order.id,
                amount: totalAmount,
                balance_remaining: totalAmount,
                due_date: dueDate.toISOString().split('T')[0],
                status: 'active'
            });
        }

        // Create delivery record
        await supabase.from('deliveries').insert({
            order_id: order.id,
            status: 'pending'
        });

        // Send notifications (non-blocking)
        sendOrderConfirmation(req.user.phone, order.id).catch(() => {});
        sendOrderConfirmationEmail(req.user.email, req.user.name, {
            id: order.id,
            total: totalAmount,
            address: delivery_address,
            items: orderItems.map((item, i) => ({
                name: products.find(p => p.id === items[i].product_id)?.name || 'Feed',
                quantity: item.quantity,
                price: item.unit_price * item.quantity
            }))
        }).catch(() => {});

        return success(res, order, 201);
    } catch (err) {
        next(err);
    }
}

// GET /api/orders
async function list(req, res, next) {
    try {
        const { page = 1, limit = 20, status } = req.query;
        const offset = (page - 1) * limit;

        let query = supabase
            .from('orders')
            .select(`
                *,
                order_items (
                    id, quantity, unit_price,
                    products:product_id (id, name, image_url)
                ),
                deliveries (id, status, driver_id)
            `, { count: 'exact' })
            .order('created_at', { ascending: false })
            .range(offset, offset + limit - 1);

        // Customers only see their own orders
        if (req.user.role === 'customer') {
            query = query.eq('user_id', req.user.id);
        }

        if (status) {
            query = query.eq('delivery_status', status);
        }

        const { data, error: dbError, count } = await query;
        if (dbError) return error(res, 'Failed to fetch orders', 500);

        return success(res, {
            orders: data,
            total: count,
            page: Number(page),
            totalPages: Math.ceil(count / limit)
        });
    } catch (err) {
        next(err);
    }
}

// GET /api/orders/:id
async function getById(req, res, next) {
    try {
        let query = supabase
            .from('orders')
            .select(`
                *,
                users:user_id (id, name, phone),
                order_items (
                    id, quantity, unit_price,
                    products:product_id (id, name, image_url, category)
                ),
                deliveries (
                    id, status, driver_id, proof_image_url, signature_url,
                    picked_up_at, delivered_at,
                    driver:driver_id (id, name, phone)
                ),
                payments (id, amount, status, reference, created_at)
            `)
            .eq('id', req.params.id)
            .single();

        // Customers can only view their own orders
        if (req.user.role === 'customer') {
            query = query.eq('user_id', req.user.id);
        }

        const { data, error: dbError } = await query;
        if (dbError || !data) return error(res, 'Order not found', 404);

        return success(res, data);
    } catch (err) {
        next(err);
    }
}

module.exports = { create, list, getById };
