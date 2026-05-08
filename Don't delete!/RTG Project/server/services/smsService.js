const SMS_API_KEY = process.env.SMS_API_KEY;
const SMS_SENDER_ID = process.env.SMS_SENDER_ID || 'RTGFeed';

async function sendSms(phone, message) {
    // In development, log the SMS instead of sending
    if (process.env.NODE_ENV !== 'production' || !SMS_API_KEY) {
        console.log(`[SMS] To: ${phone} | Message: ${message}`);
        return true;
    }

    // Production: integrate with SMS provider (e.g., Termii, Africa's Talking)
    // Replace this with your actual SMS provider API call
    try {
        // Example for a generic SMS API:
        // const response = await fetch('https://api.smsprovider.com/send', {
        //     method: 'POST',
        //     headers: {
        //         'Content-Type': 'application/json',
        //         'Authorization': `Bearer ${SMS_API_KEY}`
        //     },
        //     body: JSON.stringify({
        //         to: phone,
        //         from: SMS_SENDER_ID,
        //         message: message
        //     })
        // });
        // return response.ok;

        console.log(`[SMS] To: ${phone} | Message: ${message}`);
        return true;
    } catch (err) {
        console.error('SMS send failed:', err.message);
        return false;
    }
}

async function sendOtpSms(phone, code) {
    return sendSms(phone, `Your RTG Feed verification code is: ${code}. Valid for 10 minutes.`);
}

async function sendOrderConfirmation(phone, orderId) {
    return sendSms(phone, `Your RTG Feed order #${orderId.slice(0, 8)} has been placed successfully.`);
}

async function sendDeliveryUpdate(phone, status) {
    const statusMessages = {
        assigned: 'A driver has been assigned to your order.',
        picked_up: 'Your order has been picked up and is on its way.',
        in_transit: 'Your order is in transit.',
        delivered: 'Your order has been delivered. Thank you!'
    };
    const message = statusMessages[status] || `Delivery status updated: ${status}`;
    return sendSms(phone, `RTG Feed: ${message}`);
}

module.exports = { sendSms, sendOtpSms, sendOrderConfirmation, sendDeliveryUpdate };
