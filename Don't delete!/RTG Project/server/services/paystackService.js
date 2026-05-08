const crypto = require('crypto');
const { PAYSTACK_SECRET_KEY, PAYSTACK_BASE_URL } = require('../config/paystack');

async function initializeTransaction(email, amount, reference, callbackUrl) {
    const response = await fetch(`${PAYSTACK_BASE_URL}/transaction/initialize`, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${PAYSTACK_SECRET_KEY}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            email: email || 'customer@rtgfeed.com',
            amount: Math.round(amount * 100), // Paystack uses kobo
            reference,
            callback_url: callbackUrl
        })
    });

    const data = await response.json();
    if (!data.status) {
        throw new Error(data.message || 'Paystack initialization failed');
    }

    return data.data;
}

async function verifyTransaction(reference) {
    const response = await fetch(`${PAYSTACK_BASE_URL}/transaction/verify/${reference}`, {
        headers: {
            'Authorization': `Bearer ${PAYSTACK_SECRET_KEY}`
        }
    });

    const data = await response.json();
    return data;
}

function verifyWebhookSignature(body, signature) {
    const hash = crypto
        .createHmac('sha512', PAYSTACK_SECRET_KEY)
        .update(JSON.stringify(body))
        .digest('hex');

    return hash === signature;
}

module.exports = { initializeTransaction, verifyTransaction, verifyWebhookSignature };
