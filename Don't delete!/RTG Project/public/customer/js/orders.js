// Orders page logic

document.addEventListener('DOMContentLoaded', () => {
    if (!requireAuth()) return;

    const path = window.location.pathname;
    if (path.includes('order-detail')) {
        loadOrderDetail();
    } else {
        loadOrders();
    }
});

async function loadOrders() {
    const container = document.getElementById('ordersList');
    if (!container) return;

    container.innerHTML = '<div class="loading-overlay"><div class="spinner"></div></div>';

    const result = await api.get('/orders');
    if (!result.success) {
        container.innerHTML = '<div class="empty-state"><div class="empty-state__title">Failed to load orders</div></div>';
        return;
    }

    const orders = result.data.orders;
    if (orders.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state__icon">📋</div>
                <div class="empty-state__title">No orders yet</div>
                <p class="card__text">Start shopping to see your orders here.</p>
                <a href="/catalog.html" class="btn btn--primary" style="margin-top: 16px;">Browse Products</a>
            </div>
        `;
        return;
    }

    container.innerHTML = orders.map(order => `
        <div class="order-card" onclick="window.location.href='/order-detail.html?id=${order.id}'">
            <div class="order-card__header">
                <span class="order-card__id">Order #${order.id.slice(0, 8)}</span>
                <span class="order-card__date">${formatDate(order.created_at)}</span>
            </div>
            <div style="font-size: 0.875rem; color: var(--text-secondary);">
                ${order.order_items.length} item(s)
            </div>
            <div class="order-card__footer">
                <span class="order-card__amount">${formatMoney(order.total_amount)}</span>
                <div style="display: flex; gap: 6px;">
                    <span class="badge badge--${order.payment_status}">${order.payment_status}</span>
                    <span class="badge badge--${order.delivery_status}">${order.delivery_status.replace('_', ' ')}</span>
                </div>
            </div>
        </div>
    `).join('');
}

async function loadOrderDetail() {
    const container = document.getElementById('orderDetail');
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const orderId = params.get('id');
    if (!orderId) {
        window.location.href = '/orders.html';
        return;
    }

    container.innerHTML = '<div class="loading-overlay"><div class="spinner"></div></div>';

    const result = await api.get(`/orders/${orderId}`);
    if (!result.success) {
        container.innerHTML = '<div class="empty-state"><div class="empty-state__title">Order not found</div></div>';
        return;
    }

    const order = result.data;
    const delivery = order.deliveries?.[0];

    const statusSteps = ['pending', 'assigned', 'picked_up', 'in_transit', 'delivered'];
    const currentIdx = statusSteps.indexOf(order.delivery_status);

    container.innerHTML = `
        <div class="checkout-section">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                <h2 style="font-size: 1.125rem; font-weight: 700;">Order #${order.id.slice(0, 8)}</h2>
                <span class="badge badge--${order.payment_status}">${order.payment_status}</span>
            </div>
            <p style="font-size: 0.875rem; color: var(--text-secondary);">${formatDate(order.created_at)}</p>
        </div>

        <div class="checkout-section">
            <div class="checkout-section__title">Items</div>
            ${order.order_items.map(item => `
                <div class="order-detail__item">
                    <span>${item.products?.name || 'Product'} x ${item.quantity}</span>
                    <span>${formatMoney(item.unit_price * item.quantity)}</span>
                </div>
            `).join('')}
            <div class="cart-summary__row cart-summary__total">
                <span>Total</span>
                <span>${formatMoney(order.total_amount)}</span>
            </div>
        </div>

        <div class="checkout-section">
            <div class="checkout-section__title">Delivery Status</div>
            <div class="order-timeline">
                ${statusSteps.map((step, i) => `
                    <div class="timeline-step ${i < currentIdx ? 'timeline-step--done' : ''} ${i === currentIdx ? 'timeline-step--active' : ''}">
                        <div class="timeline-step__dot">${i <= currentIdx ? '✓' : ''}</div>
                        <div class="timeline-step__info">
                            <div class="timeline-step__label">${step.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}</div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>

        ${delivery && ['assigned', 'picked_up', 'in_transit'].includes(delivery.status) ? `
            <div class="checkout-section">
                <div class="checkout-section__title">Live Tracking</div>
                <div class="tracking-map" id="trackingMap">
                    <div style="display:flex;align-items:center;justify-content:center;height:100%;color:var(--text-secondary);">
                        Map loading...
                    </div>
                </div>
            </div>
        ` : ''}

        <div class="checkout-section">
            <div class="checkout-section__title">Delivery Address</div>
            <p style="font-size: 0.875rem;">${order.delivery_address}</p>
        </div>

        ${delivery?.proof_image_url ? `
            <div class="checkout-section">
                <div class="checkout-section__title">Proof of Delivery</div>
                <img src="${delivery.proof_image_url}" alt="Proof" style="max-width: 100%; border-radius: var(--radius);">
            </div>
        ` : ''}
    `;

    // Init SSE tracking if delivery is active
    if (delivery && ['assigned', 'picked_up', 'in_transit'].includes(delivery.status)) {
        initTracking(delivery.id);
    }
}

function initTracking(deliveryId) {
    const token = localStorage.getItem('rtg_token');
    const evtSource = new EventSource(`/api/delivery/track/${deliveryId}?token=${token}`);

    evtSource.onmessage = (event) => {
        const data = JSON.parse(event.data);
        if (data.type === 'location' || data.type === 'init') {
            const location = data.type === 'init' ? data.location : data;
            if (location?.lat && location?.lng) {
                updateMap(location.lat, location.lng);
            }
        }
    };

    evtSource.onerror = () => {
        console.log('SSE connection lost, retrying...');
    };
}

function updateMap(lat, lng) {
    const mapContainer = document.getElementById('trackingMap');
    if (!mapContainer) return;

    // Use Google Maps embed as a simple solution
    const apiKey = ''; // Would be injected from config
    if (apiKey) {
        mapContainer.innerHTML = `
            <iframe
                width="100%" height="100%" frameborder="0" style="border:0"
                src="https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=${lat},${lng}&zoom=15"
                allowfullscreen>
            </iframe>
        `;
    } else {
        mapContainer.innerHTML = `
            <div style="display:flex;align-items:center;justify-content:center;height:100%;flex-direction:column;color:var(--text-secondary);font-size:0.875rem;">
                <strong>Driver Location</strong>
                <span>Lat: ${lat}, Lng: ${lng}</span>
            </div>
        `;
    }
}
