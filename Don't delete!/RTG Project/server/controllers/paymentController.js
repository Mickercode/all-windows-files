const crypto = require('crypto');
const { supabase } = require('../config/supabase');
const { success, error } = require('../utils/response');
const { initializeTransaction, verifyWebhookSignature } = require('../services/paystackService');

// POST /api/payments/initiate
async function initiate(req, res, next) {
    try {
        const { order_id, callback_url } = req.body;

        if (!order_id) return error(res, 'Order ID is required');

        // Fetch order
        const { data: order, error: orderErr } = await supabase
            .from('orders')
            .select('*')
            .eq('id', order_id)
            .eq('user_id', req.user.id)
            .eq('payment_status', 'pending')
            .single();

        if (orderErr || !order) {
            return error(res, 'Order not found or already paid', 404);
        }

        // Generate reference
        const reference = `RTG-${order.id.slice(0, 8)}-${Date.now()}`;

        // Create payment record
        const { error: payError } = await supabase
            .from('payments')
            .insert({
                order_id: order.id,
                amount: order.total_amount,
                reference,
                status: 'pending'
            });

        if (payError) return error(res, 'Failed to create payment record', 500);

        // Initialize Paystack transaction
        const paystackData = await initializeTransaction(
            null, // email - Paystack allows null for non-email flows
            order.total_amount,
            reference,
            callback_url || `${req.protocol}://${req.get('host')}/payment-callback`
        );

        return success(res, {
            authorization_url: paystackData.authorization_url,
            access_code: paystackData.access_code,
            reference
        });
    } catch (err) {
        next(err);
    }
}

// POST /api/payments/webhook
async function webhook(req, res, next) {
    try {
        // Verify Paystack signature
        const signature = req.headers['x-paystack-signature'];
        if (!verifyWebhookSignature(req.body, signature)) {
            return res.status(400).send('Invalid signature');
        }

        const event = req.body;

        if (event.event === 'charge.success') {
            const { reference, amount } = event.data;

            // Update payment status
            const { data: payment } = await supabase
                .from('payments')
                .update({
                    status: 'success',
                    paystack_ref: event.data.id.toString()
                })
                .eq('reference', reference)
                .select()
                .single();

            if (payment) {
                // Update order payment status
                await supabase
                    .from('orders')
                    .update({ payment_status: 'paid' })
                    .eq('id', payment.order_id);
            }
        }

        // Always return 200 to Paystack
        return res.status(200).send('OK');
    } catch (err) {
        console.error('Webhook error:', err);
        return res.status(200).send('OK');
    }
}

// POST /api/payments/verify
async function verify(req, res, next) {
    try {
        const { reference } = req.body;
        if (!reference) return error(res, 'Reference is required');

        const { data: payment } = await supabase
            .from('payments')
            .select('*, orders!inner(user_id)')
            .eq('reference', reference)
            .single();

        if (!payment) return error(res, 'Payment not found', 404);

        // Customers can only verify their own payments
        if (req.user.role === 'customer' && payment.orders.user_id !== req.user.id) {
            return error(res, 'Unauthorized', 403);
        }

        return success(res, {
            status: payment.status,
            amount: payment.amount,
            reference: payment.reference
        });
    } catch (err) {
        next(err);
    }
}

module.exports = { initiate, webhook, verify };
