document.addEventListener('DOMContentLoaded', () => {
    if (!requireAdmin()) return;

    const user = getUser();
    document.getElementById('adminName').textContent = `Welcome, ${user.name}`;
    loadDashboard();
});

async function loadDashboard() {
    const result = await api.get('/admin/dashboard');
    if (!result.success) {
        showToast('Failed to load dashboard', 'error');
        return;
    }

    const d = result.data;

    document.getElementById('statsGrid').innerHTML = `
        <div class="stat-card">
            <div class="stat-card__value">${d.orders_today}</div>
            <div class="stat-card__label">Orders Today</div>
        </div>
        <div class="stat-card">
            <div class="stat-card__value">${formatMoney(d.total_revenue)}</div>
            <div class="stat-card__label">Total Revenue</div>
        </div>
        <div class="stat-card">
            <div class="stat-card__value">${d.pending_deliveries}</div>
            <div class="stat-card__label">Pending Deliveries</div>
        </div>
        <div class="stat-card">
            <div class="stat-card__value">${d.overdue_credits}</div>
            <div class="stat-card__label">Overdue Credits (${formatMoney(d.overdue_amount)})</div>
        </div>
    `;

    const orders = d.recent_orders;
    document.getElementById('recentOrders').innerHTML = orders.length === 0
        ? '<tr><td colspan="6" style="text-align:center;padding:24px;color:var(--text-secondary);">No orders yet</td></tr>'
        : orders.map(o => `
            <tr onclick="window.location.href='/admin/orders.html?id=${o.id}'" style="cursor:pointer;">
                <td>#${o.id.slice(0, 8)}</td>
                <td>${o.users?.name || 'N/A'}</td>
                <td>${formatMoney(o.total_amount)}</td>
                <td><span class="badge badge--${o.payment_status}">${o.payment_status}</span></td>
                <td><span class="badge badge--${o.delivery_status}">${o.delivery_status.replace('_', ' ')}</span></td>
                <td>${formatDate(o.created_at)}</td>
            </tr>
        `).join('');
}
