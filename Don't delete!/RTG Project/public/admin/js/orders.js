document.addEventListener('DOMContentLoaded', () => {
    if (!requireAdmin()) return;
    loadOrders();
});

async function loadOrders() {
    const status = document.getElementById('statusFilter')?.value || '';
    const tbody = document.getElementById('ordersTable');

    let url = '/orders?limit=50';
    if (status) url += `&status=${status}`;

    const result = await api.get(url);
    if (!result.success) {
        tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;">Failed to load orders</td></tr>';
        return;
    }

    const orders = result.data.orders;
    if (orders.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;padding:24px;color:var(--text-secondary);">No orders found</td></tr>';
        return;
    }

    tbody.innerHTML = orders.map(o => `
        <tr>
            <td>#${o.id.slice(0, 8)}</td>
            <td>${o.order_items?.length || 0}</td>
            <td>${o.order_items?.length || 0} items</td>
            <td>${formatMoney(o.total_amount)}</td>
            <td><span class="badge badge--${o.payment_status}">${o.payment_status}</span></td>
            <td><span class="badge badge--${o.delivery_status}">${o.delivery_status.replace('_', ' ')}</span></td>
            <td>${formatDate(o.created_at)}</td>
            <td>
                ${o.delivery_status === 'pending' && o.payment_status === 'paid' ? `
                    <button class="btn btn--primary btn--sm" onclick="assignDriver('${o.id}')">Assign Driver</button>
                ` : ''}
                <button class="btn btn--ghost btn--sm" onclick="viewOrder('${o.id}')">View</button>
            </td>
        </tr>
    `).join('');
}

async function assignDriver(orderId) {
    const driversResult = await api.get('/admin/drivers');
    if (!driversResult.success) {
        showToast('Failed to load drivers', 'error');
        return;
    }

    const drivers = driversResult.data;
    const options = drivers.map(d =>
        `<option value="${d.id}">${d.name} (${d.active_deliveries} active)</option>`
    ).join('');

    showModal('Assign Driver', `
        <div class="form-group">
            <label class="form-label">Select Driver</label>
            <select class="form-select" id="driverSelect">
                <option value="">Choose a driver...</option>
                ${options}
            </select>
        </div>
    `, `
        <button class="btn btn--ghost" onclick="closeModal()">Cancel</button>
        <button class="btn btn--primary" onclick="confirmAssign('${orderId}')">Assign</button>
    `);
}

async function confirmAssign(orderId) {
    const driverId = document.getElementById('driverSelect').value;
    if (!driverId) {
        showToast('Please select a driver', 'error');
        return;
    }

    const result = await api.post('/delivery/assign', { order_id: orderId, driver_id: driverId });
    if (result.success) {
        showToast('Driver assigned successfully', 'success');
        closeModal();
        loadOrders();
    } else {
        showToast(result.message || 'Assignment failed', 'error');
    }
}

async function viewOrder(orderId) {
    const result = await api.get(`/orders/${orderId}`);
    if (!result.success) {
        showToast('Failed to load order', 'error');
        return;
    }

    const o = result.data;
    showModal(`Order #${o.id.slice(0, 8)}`, `
        <div style="margin-bottom: 16px;">
            <strong>Customer:</strong> ${o.users?.name || 'N/A'} (${o.users?.phone || ''})<br>
            <strong>Date:</strong> ${formatDate(o.created_at)}<br>
            <strong>Address:</strong> ${o.delivery_address}<br>
            <strong>Payment:</strong> <span class="badge badge--${o.payment_status}">${o.payment_status}</span>
            <strong>Delivery:</strong> <span class="badge badge--${o.delivery_status}">${o.delivery_status.replace('_', ' ')}</span>
        </div>
        <table class="data-table" style="margin-bottom: 12px;">
            <thead><tr><th>Product</th><th>Qty</th><th>Price</th><th>Total</th></tr></thead>
            <tbody>
                ${(o.order_items || []).map(item => `
                    <tr>
                        <td>${item.products?.name || 'Product'}</td>
                        <td>${item.quantity}</td>
                        <td>${formatMoney(item.unit_price)}</td>
                        <td>${formatMoney(item.unit_price * item.quantity)}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
        <div style="text-align: right; font-weight: 700; font-size: 1.125rem;">
            Total: ${formatMoney(o.total_amount)}
        </div>
    `);
}
