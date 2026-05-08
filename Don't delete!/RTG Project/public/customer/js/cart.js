// Cart management using localStorage

const CART_KEY = 'rtg_cart';

function getCart() {
    return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
}

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartBadge();
}

function addToCart(product) {
    const cart = getCart();
    const existing = cart.find(item => item.product_id === product.id);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({
            product_id: product.id,
            name: product.name,
            price: product.price,
            image_url: product.image_url,
            quantity: 1
        });
    }

    saveCart(cart);
    showToast(`${product.name} added to cart`, 'success');
}

function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(item => item.product_id !== productId);
    saveCart(cart);
}

function updateQuantity(productId, quantity) {
    const cart = getCart();
    const item = cart.find(i => i.product_id === productId);
    if (item) {
        if (quantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = quantity;
            saveCart(cart);
        }
    }
}

function getCartTotal() {
    const cart = getCart();
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

function clearCart() {
    localStorage.removeItem(CART_KEY);
    updateCartBadge();
}

// Render cart page
function renderCartPage() {
    const cart = getCart();
    const container = document.getElementById('cartItems');
    const summary = document.getElementById('cartSummary');

    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state__icon">🛒</div>
                <div class="empty-state__title">Your cart is empty</div>
                <p class="card__text">Browse our products and add items to your cart.</p>
                <a href="/catalog.html" class="btn btn--primary" style="margin-top: 16px;">Browse Products</a>
            </div>
        `;
        if (summary) summary.classList.add('hidden');
        return;
    }

    container.innerHTML = cart.map(item => `
        <div class="cart-item" data-id="${item.product_id}">
            <img src="${item.image_url || '/images/placeholder.png'}" alt="${item.name}" class="cart-item__img">
            <div class="cart-item__info">
                <div class="cart-item__name">${item.name}</div>
                <div class="cart-item__price">${formatMoney(item.price)}</div>
                <div class="cart-item__qty">
                    <button onclick="changeQty('${item.product_id}', -1)">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQty('${item.product_id}', 1)">+</button>
                </div>
                <button class="cart-item__remove" onclick="removeItem('${item.product_id}')">Remove</button>
            </div>
        </div>
    `).join('');

    if (summary) {
        summary.classList.remove('hidden');
        const subtotal = getCartTotal();
        summary.innerHTML = `
            <div class="cart-summary__row">
                <span>Subtotal</span>
                <span>${formatMoney(subtotal)}</span>
            </div>
            <div class="cart-summary__row cart-summary__total">
                <span>Total</span>
                <span>${formatMoney(subtotal)}</span>
            </div>
            <a href="/checkout.html" class="btn btn--primary btn--full btn--lg" style="margin-top: 16px;">Proceed to Checkout</a>
        `;
    }
}

function changeQty(productId, delta) {
    const cart = getCart();
    const item = cart.find(i => i.product_id === productId);
    if (item) {
        updateQuantity(productId, item.quantity + delta);
        renderCartPage();
    }
}

function removeItem(productId) {
    removeFromCart(productId);
    renderCartPage();
}

// Init cart page
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('cartItems')) {
        renderCartPage();
    }
});
