// Credit page logic

document.addEventListener('DOMContentLoaded', () => {
    if (!requireAuth()) return;
    loadCreditInfo();
});

async function loadCreditInfo() {
    const container = document.getElementById('creditContent');
    if (!container) return;

    container.innerHTML = '<div class="loading-overlay"><div class="spinner"></div></div>';

    const result = await api.get('/credit');
    if (!result.success) {
        container.innerHTML = '<div class="empty-state"><div class="empty-state__title">Failed to load credit info</div></div>';
        return;
    }

    const data = result.data;

    container.innerHTML = `
        <div class="credit-summary">
            <div class="credit-card">
                <div class="credit-card__value">${formatMoney(data.credit_limit)}</div>
                <div class="credit-card__label">Credit Limit</div>
            </div>
            <div class="credit-card">
                <div class="credit-card__value">${formatMoney(data.available_credit)}</div>
                <div class="credit-card__label">Available</div>
            </div>
            <div class="credit-card">
                <div class="credit-card__value">${formatMoney(data.used_credit)}</div>
                <div class="credit-card__label">Used</div>
            </div>
        </div>

        <h3 style="margin-bottom: 12px; font-size: 1.125rem;">Credit History</h3>
        ${data.credits.length === 0 ? `
            <div class="empty-state">
                <div class="empty-state__title">No credit records</div>
                <p class="card__text">You haven't used credit for any orders yet.</p>
            </div>
        ` : data.credits.map(credit => `
            <div class="card" style="margin-bottom: 12px;">
                <div class="card__body">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <div>
                            <div class="card__title">${formatMoney(credit.amount)}</div>
                            <div class="card__text">Due: ${formatDate(credit.due_date)}</div>
                        </div>
                        <div style="text-align: right;">
                            <span class="badge badge--${credit.status}">${credit.status}</span>
                            <div class="card__text" style="margin-top: 4px;">
                                Balance: ${formatMoney(credit.balance_remaining)}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `).join('')}
    `;
}
