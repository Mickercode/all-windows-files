// Checkout page logic

document.addEventListener('DOMContentLoaded', () => {
    if (!requireAuth()) return;

    const cart = getCart();
    if (cart.length === 0) {
        window.location.href = '/cart.html';
        return;
    }

    renderOrderSummary();
    initPaymentSelection();
    initCheckoutForm();
});

function renderOrderSummary() {
    const container = document.getElementById('orderSummary');
    if (!container) return;

    const cart = getCart();
    const total = getCartTotal();

    container.innerHTML = `
        ${cart.map(item => `
            <div class="order-detail__item">
                <span>${item.name} x ${item.quantity}</span>
                <span>${formatMoney(item.price * item.quantity)}</span>
            </div>
        `).join('')}
        <div class="cart-summary__row cart-summary__total">
            <span>Total</span>
            <span>${formatMoney(total)}</span>
        </div>
    `;
}

function initPaymentSelection() {
    document.querySelectorAll('.payment-option').forEach(opt => {
        opt.addEventListener('click', () => {
            document.querySelectorAll('.payment-option').forEach(o => o.classList.remove('payment-option--selected'));
            opt.classList.add('payment-option--selected');
            opt.querySelector('input[type="radio"]').checked = true;
        });
    });
}

function initCheckoutForm() {
    const form = document.getElementById('checkoutForm');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const address = document.getElementById('deliveryAddress').value.trim();
        const paymentMethod = document.querySelector('input[name="payment"]:checked')?.value;
        const notes = document.getElementById('orderNotes')?.value?.trim() || '';

        if (!address) {
            showToast('Please enter a delivery address', 'error');
            return;
        }
        if (!paymentMethod) {
            showToast('Please select a payment method', 'error');
            return;
        }

        const cart = getCart();
        const btn = form.querySelector('button[type="submit"]');
        btn.disabled = true;
        btn.textContent = 'Placing order...';

        // Create order
        const orderResult = await api.post('/orders', {
            items: cart.map(item => ({
                product_id: item.product_id,
                quantity: item.quantity
            })),
            delivery_address: address,
            payment_method: paymentMethod,
            notes
        });

        if (!orderResult.success) {
            showToast(orderResult.message || 'Failed to place order', 'error');
            btn.disabled = false;
            btn.textContent = 'Place Order';
            return;
        }

        const order = orderResult.data;

        // If paystack, initiate payment
        if (paymentMethod === 'paystack') {
            const payResult = await api.post('/payments/initiate', {
                order_id: order.id,
                callback_url: `${window.location.origin}/order-success.html?id=${order.id}`
            });

            if (payResult.success) {
                clearCart();
                // Redirect to Paystack payment page
                window.location.href = payResult.data.authorization_url;
                return;
            } else {
                showToast('Payment initialization failed. Your order has been created.', 'error');
            }
        }

        // Credit payment or fallback - order already created
        clearCart();
        window.location.href = '/order-success.html?id=' + order.id;
    });
}
