const { supabase } = require('../config/supabase');
const { success, error } = require('../utils/response');
const { broadcast, addConnection } = require('../services/locationService');
const { sendDeliveryUpdate } = require('../services/smsService');
const { sendDeliveryUpdateEmail } = require('../services/emailService');

// POST /api/delivery/assign (admin)
async function assign(req, res, next) {
    try {
        const { order_id, driver_id } = req.body;

        if (!order_id || !driver_id) {
            return error(res, 'Order ID and Driver ID are required');
        }

        // Verify driver exists and is a driver
        const { data: driver } = await supabase
            .from('users')
            .select('id, name, role')
            .eq('id', driver_id)
            .eq('role', 'driver')
            .single();

        if (!driver) return error(res, 'Driver not found', 404);

        // Update delivery
        const { data: delivery, error: dbError } = await supabase
            .from('deliveries')
            .update({
                driver_id,
                status: 'assigned'
            })
            .eq('order_id', order_id)
            .select()
            .single();

        if (dbError || !delivery) return error(res, 'Delivery not found', 404);

        // Update order delivery status
        await supabase
            .from('orders')
            .update({ delivery_status: 'assigned' })
            .eq('id', order_id);

        // Get customer details for notifications
        const { data: order } = await supabase
            .from('orders')
            .select('users:user_id(name, email, phone)')
            .eq('id', order_id)
            .single();

        if (order?.users) {
            sendDeliveryUpdate(order.users.phone, 'assigned').catch(() => {});
            sendDeliveryUpdateEmail(order.users.email, order.users.name, 'assigned', order_id).catch(() => {});
        }

        return success(res, delivery);
    } catch (err) {
        next(err);
    }
}

// PUT /api/delivery/:id/status (driver)
async function updateStatus(req, res, next) {
    try {
        const { status } = req.body;
        const validStatuses = ['picked_up', 'in_transit', 'delivered', 'failed'];

        if (!validStatuses.includes(status)) {
            return error(res, `Status must be one of: ${validStatuses.join(', ')}`);
        }

        const updates = { status };
        if (status === 'picked_up') updates.picked_up_at = new Date().toISOString();
        if (status === 'delivered') updates.delivered_at = new Date().toISOString();

        const { data: delivery, error: dbError } = await supabase
            .from('deliveries')
            .update(updates)
            .eq('id', req.params.id)
            .eq('driver_id', req.user.id)
            .select()
            .single();

        if (dbError || !delivery) return error(res, 'Delivery not found', 404);

        // Update order delivery status
        await supabase
            .from('orders')
            .update({ delivery_status: status })
            .eq('id', delivery.order_id);

        // Broadcast status update via SSE
        broadcast(delivery.id, { type: 'status', status });

        // Notify customer
        const { data: order } = await supabase
            .from('orders')
            .select('users:user_id(name, email, phone)')
            .eq('id', delivery.order_id)
            .single();

        if (order?.users) {
            sendDeliveryUpdate(order.users.phone, status).catch(() => {});
            sendDeliveryUpdateEmail(order.users.email, order.users.name, status, delivery.order_id).catch(() => {});
        }

        return success(res, delivery);
    } catch (err) {
        next(err);
    }
}

// POST /api/delivery/:id/proof (driver)
async function uploadProof(req, res, next) {
    try {
        const { proof_image_url, signature_url } = req.body;

        const { data, error: dbError } = await supabase
            .from('deliveries')
            .update({ proof_image_url, signature_url })
            .eq('id', req.params.id)
            .eq('driver_id', req.user.id)
            .select()
            .single();

        if (dbError || !data) return error(res, 'Delivery not found', 404);
        return success(res, data);
    } catch (err) {
        next(err);
    }
}

// POST /api/delivery/location (driver)
async function updateLocation(req, res, next) {
    try {
        const { lat, lng, heading, speed, delivery_id } = req.body;

        if (!lat || !lng) {
            return error(res, 'Latitude and longitude are required');
        }

        // Upsert driver location
        await supabase
            .from('driver_locations')
            .upsert({
                driver_id: req.user.id,
                lat,
                lng,
                heading,
                speed,
                updated_at: new Date().toISOString()
            });

        // Broadcast to SSE listeners
        if (delivery_id) {
            broadcast(delivery_id, {
                type: 'location',
                lat,
                lng,
                heading,
                speed,
                timestamp: new Date().toISOString()
            });
        }

        return success(res, { message: 'Location updated' });
    } catch (err) {
        next(err);
    }
}

// GET /api/delivery/track/:id (SSE endpoint)
async function trackDelivery(req, res, next) {
    try {
        const deliveryId = req.params.id;

        // Set SSE headers
        res.writeHead(200, {
            'Content-Type': 'text/event-stream',
            'Cache-Control': 'no-cache',
            'Connection': 'keep-alive'
        });

        // Send initial data
        const { data: delivery } = await supabase
            .from('deliveries')
            .select('*, driver_locations:driver_id(lat, lng, heading, speed, updated_at)')
            .eq('id', deliveryId)
            .single();

        if (delivery) {
            res.write(`data: ${JSON.stringify({
                type: 'init',
                status: delivery.status,
                location: delivery.driver_locations
            })}\n\n`);
        }

        // Register connection for future updates
        addConnection(deliveryId, res);

        // Keep connection alive with heartbeat
        const heartbeat = setInterval(() => {
            res.write(':heartbeat\n\n');
        }, 30000);

        res.on('close', () => {
            clearInterval(heartbeat);
        });
    } catch (err) {
        next(err);
    }
}

// GET /api/delivery/my-deliveries (driver)
async function driverList(req, res, next) {
    try {
        const { status } = req.query;

        let query = supabase
            .from('deliveries')
            .select(`
                *,
                orders:order_id (
                    id, total_amount, delivery_address, delivery_lat, delivery_lng,
                    users:user_id (name, phone),
                    order_items (
                        quantity,
                        products:product_id (name)
                    )
                )
            `)
            .eq('driver_id', req.user.id)
            .order('created_at', { ascending: false });

        if (status) {
            query = query.eq('status', status);
        }

        const { data, error: dbError } = await query;
        if (dbError) return error(res, 'Failed to fetch deliveries', 500);

        return success(res, data || []);
    } catch (err) {
        next(err);
    }
}

module.exports = { assign, updateStatus, uploadProof, updateLocation, trackDelivery, driverList };
