const { supabase } = require('../config/supabase');
const { success, error } = require('../utils/response');

// GET /api/admin/dashboard
async function getStats(req, res, next) {
    try {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        // Parallel queries for dashboard stats
        const [ordersToday, totalOrders, pendingDeliveries, overdueCredits, recentOrders] = await Promise.all([
            supabase
                .from('orders')
                .select('id', { count: 'exact', head: true })
                .gte('created_at', today.toISOString()),
            supabase
                .from('orders')
                .select('total_amount'),
            supabase
                .from('deliveries')
                .select('id', { count: 'exact', head: true })
                .in('status', ['pending', 'assigned', 'picked_up', 'in_transit']),
            supabase
                .from('credits')
                .select('id, balance_remaining', { count: 'exact' })
                .eq('status', 'overdue'),
            supabase
                .from('orders')
                .select(`
                    id, total_amount, payment_status, delivery_status, created_at,
                    users:user_id (name, phone)
                `)
                .order('created_at', { ascending: false })
                .limit(10)
        ]);

        const totalRevenue = (totalOrders.data || [])
            .reduce((sum, o) => sum + Number(o.total_amount), 0);

        const overdueAmount = (overdueCredits.data || [])
            .reduce((sum, c) => sum + Number(c.balance_remaining), 0);

        return success(res, {
            orders_today: ordersToday.count || 0,
            total_revenue: totalRevenue,
            pending_deliveries: pendingDeliveries.count || 0,
            overdue_credits: overdueCredits.count || 0,
            overdue_amount: overdueAmount,
            recent_orders: recentOrders.data || []
        });
    } catch (err) {
        next(err);
    }
}

// GET /api/admin/customers
async function listCustomers(req, res, next) {
    try {
        const { page = 1, limit = 20, search } = req.query;
        const offset = (page - 1) * limit;

        let query = supabase
            .from('users')
            .select('*', { count: 'exact' })
            .eq('role', 'customer')
            .order('created_at', { ascending: false })
            .range(offset, offset + limit - 1);

        if (search) {
            query = query.or(`name.ilike.%${search}%,phone.ilike.%${search}%`);
        }

        const { data, error: dbError, count } = await query;
        if (dbError) return error(res, 'Failed to fetch customers', 500);

        return success(res, {
            customers: data,
            total: count,
            page: Number(page),
            totalPages: Math.ceil(count / limit)
        });
    } catch (err) {
        next(err);
    }
}

// GET /api/admin/drivers
async function listDrivers(req, res, next) {
    try {
        const { data: drivers, error: dbError } = await supabase
            .from('users')
            .select('*')
            .eq('role', 'driver')
            .order('created_at', { ascending: false });

        if (dbError) return error(res, 'Failed to fetch drivers', 500);

        // Get active delivery count per driver
        const driverIds = drivers.map(d => d.id);
        const { data: deliveries } = await supabase
            .from('deliveries')
            .select('driver_id')
            .in('driver_id', driverIds)
            .in('status', ['assigned', 'picked_up', 'in_transit']);

        const activeCounts = {};
        (deliveries || []).forEach(d => {
            activeCounts[d.driver_id] = (activeCounts[d.driver_id] || 0) + 1;
        });

        const driversWithStats = drivers.map(d => ({
            ...d,
            active_deliveries: activeCounts[d.id] || 0
        }));

        return success(res, driversWithStats);
    } catch (err) {
        next(err);
    }
}

// POST /api/admin/users (create driver or admin)
async function createUser(req, res, next) {
    try {
        const bcrypt = require('bcryptjs');
        const { name, email, password, role } = req.body;

        if (!name || !email || !password || !role) {
            return error(res, 'Name, email, password, and role are required');
        }
        if (!['driver', 'admin'].includes(role)) {
            return error(res, 'Role must be driver or admin');
        }

        const { data: existing } = await supabase
            .from('users')
            .select('id')
            .eq('email', email.toLowerCase().trim())
            .single();

        if (existing) return error(res, 'Email already registered', 409);

        const password_hash = await bcrypt.hash(password, 10);

        const { data, error: dbError } = await supabase
            .from('users')
            .insert({ name, email: email.toLowerCase().trim(), password_hash, role })
            .select('id, name, email, role, is_active, created_at')
            .single();

        if (dbError) return error(res, 'Failed to create user', 500);
        return success(res, data, 201);
    } catch (err) {
        next(err);
    }
}

module.exports = { getStats, listCustomers, listDrivers, createUser };
