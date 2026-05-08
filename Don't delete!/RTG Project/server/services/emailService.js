const { Resend } = require('resend');

const resend = new Resend(process.env.RESEND_API_KEY);

// Default sender — use your verified domain once set up in Resend.
// Until then, Resend allows sending from onboarding@resend.dev
const FROM = process.env.RESEND_FROM || 'RTG Livestock Feeds <onboarding@resend.dev>';

async function sendEmail({ to, subject, html, text }) {
    try {
        const { data, error } = await resend.emails.send({
            from: FROM,
            to: Array.isArray(to) ? to : [to],
            subject,
            html,
            text
        });

        if (error) {
            console.error('[Email] Send failed:', error.message);
            return false;
        }

        console.log('[Email] Sent to', to, '| ID:', data.id);
        return true;
    } catch (err) {
        console.error('[Email] Error:', err.message);
        return false;
    }
}

// ---- Transactional email templates ---- //

async function sendWelcomeEmail(email, name) {
    return sendEmail({
        to: email,
        subject: 'Welcome to RTG Livestock Feeds',
        html: `
            <div style="font-family:sans-serif;max-width:560px;margin:0 auto;color:#5C5246;">
                <div style="padding:32px 0;border-bottom:1px solid #E8E4D9;">
                    <strong style="color:#1F3324;font-size:18px;">RTG Livestock Feeds</strong>
                </div>
                <div style="padding:32px 0;">
                    <h1 style="color:#1F3324;font-size:24px;margin:0 0 16px;">Welcome, ${name}.</h1>
                    <p style="line-height:1.6;margin:0 0 16px;">Your farmer account is live. You can now browse the feed catalog, place orders, and track deliveries to your gate.</p>
                    <a href="${process.env.APP_URL || 'http://localhost:3000'}/catalog.html"
                       style="display:inline-block;background:#B85430;color:white;padding:12px 24px;border-radius:6px;text-decoration:none;font-weight:600;">
                        Browse feed catalog &rarr;
                    </a>
                    <p style="line-height:1.6;margin:24px 0 0;font-size:14px;color:#8B7E6E;">
                        Questions? Reply to this email or WhatsApp us at +234 806 861 6116.
                    </p>
                </div>
                <div style="padding:24px 0;border-top:1px solid #E8E4D9;font-size:12px;color:#8B7E6E;">
                    RTG Livestock Feeds Ltd &middot; Lagos, Nigeria
                </div>
            </div>
        `,
        text: `Welcome to RTG Livestock Feeds, ${name}. Browse the feed catalog at ${process.env.APP_URL || 'http://localhost:3000'}/catalog.html`
    });
}

async function sendOrderConfirmationEmail(email, name, order) {
    const itemsHtml = (order.items || []).map(item =>
        `<tr>
            <td style="padding:8px 0;border-bottom:1px solid #E8E4D9;">${item.name}</td>
            <td style="padding:8px 0;border-bottom:1px solid #E8E4D9;text-align:center;">${item.quantity}</td>
            <td style="padding:8px 0;border-bottom:1px solid #E8E4D9;text-align:right;">₦${Number(item.price).toLocaleString()}</td>
        </tr>`
    ).join('');

    return sendEmail({
        to: email,
        subject: `Order confirmed — #${order.id.slice(0, 8)}`,
        html: `
            <div style="font-family:sans-serif;max-width:560px;margin:0 auto;color:#5C5246;">
                <div style="padding:32px 0;border-bottom:1px solid #E8E4D9;">
                    <strong style="color:#1F3324;font-size:18px;">RTG Livestock Feeds</strong>
                </div>
                <div style="padding:32px 0;">
                    <h1 style="color:#1F3324;font-size:24px;margin:0 0 8px;">Order confirmed.</h1>
                    <p style="color:#8B7E6E;font-size:14px;margin:0 0 24px;">Order #${order.id.slice(0, 8)} &middot; ${new Date().toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' })}</p>

                    <table style="width:100%;border-collapse:collapse;font-size:14px;">
                        <thead>
                            <tr style="border-bottom:2px solid #E8E4D9;">
                                <th style="text-align:left;padding:8px 0;color:#1F3324;">Item</th>
                                <th style="text-align:center;padding:8px 0;color:#1F3324;">Qty</th>
                                <th style="text-align:right;padding:8px 0;color:#1F3324;">Price</th>
                            </tr>
                        </thead>
                        <tbody>${itemsHtml}</tbody>
                    </table>

                    <div style="text-align:right;padding:16px 0;font-size:18px;font-weight:600;color:#1F3324;">
                        Total: ₦${Number(order.total).toLocaleString()}
                    </div>

                    <p style="line-height:1.6;margin:16px 0 0;">Delivering to: <strong>${order.address}</strong></p>
                    <p style="line-height:1.6;margin:8px 0 0;font-size:14px;color:#8B7E6E;">You'll receive SMS updates when your order is dispatched.</p>
                </div>
                <div style="padding:24px 0;border-top:1px solid #E8E4D9;font-size:12px;color:#8B7E6E;">
                    RTG Livestock Feeds Ltd &middot; Lagos, Nigeria
                </div>
            </div>
        `,
        text: `Order #${order.id.slice(0, 8)} confirmed. Total: ₦${Number(order.total).toLocaleString()}. Delivering to: ${order.address}`
    });
}

async function sendDeliveryUpdateEmail(email, name, status, orderId) {
    const statusMessages = {
        assigned: 'A driver has been assigned to your order and will begin pickup shortly.',
        picked_up: 'Your feed has been picked up from the mill and is on the way.',
        in_transit: 'Your delivery is in transit. You can track your driver in the app.',
        delivered: 'Your feed has been delivered. Thank you for ordering with RTG.'
    };

    const message = statusMessages[status] || `Delivery status updated to: ${status}`;

    return sendEmail({
        to: email,
        subject: `Delivery update — Order #${orderId.slice(0, 8)}`,
        html: `
            <div style="font-family:sans-serif;max-width:560px;margin:0 auto;color:#5C5246;">
                <div style="padding:32px 0;border-bottom:1px solid #E8E4D9;">
                    <strong style="color:#1F3324;font-size:18px;">RTG Livestock Feeds</strong>
                </div>
                <div style="padding:32px 0;">
                    <h1 style="color:#1F3324;font-size:24px;margin:0 0 16px;">Delivery update</h1>
                    <p style="color:#8B7E6E;font-size:14px;margin:0 0 16px;">Order #${orderId.slice(0, 8)}</p>
                    <p style="line-height:1.6;margin:0 0 24px;">${message}</p>
                    <a href="${process.env.APP_URL || 'http://localhost:3000'}/orders.html"
                       style="display:inline-block;background:#B85430;color:white;padding:12px 24px;border-radius:6px;text-decoration:none;font-weight:600;">
                        View order &rarr;
                    </a>
                </div>
                <div style="padding:24px 0;border-top:1px solid #E8E4D9;font-size:12px;color:#8B7E6E;">
                    RTG Livestock Feeds Ltd &middot; Lagos, Nigeria
                </div>
            </div>
        `,
        text: `Order #${orderId.slice(0, 8)} update: ${message}`
    });
}

module.exports = {
    sendEmail,
    sendWelcomeEmail,
    sendOrderConfirmationEmail,
    sendDeliveryUpdateEmail
};
