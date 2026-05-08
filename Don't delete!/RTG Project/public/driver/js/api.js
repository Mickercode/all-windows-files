const API_BASE = '/api';

const api = {
    async request(path, options = {}) {
        const token = localStorage.getItem('rtg_token');
        const headers = options.headers || {};

        if (!(options.body instanceof FormData)) {
            headers['Content-Type'] = 'application/json';
        }
        if (token) headers['Authorization'] = `Bearer ${token}`;

        try {
            const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
            if (res.status === 401) {
                localStorage.removeItem('rtg_token');
                localStorage.removeItem('rtg_user');
                window.location.href = '/driver/login.html';
                return null;
            }
            return await res.json();
        } catch (err) {
            console.error('API Error:', err);
            return { success: false, message: 'Network error' };
        }
    },
    get(path) { return this.request(path); },
    post(path, body) { return this.request(path, { method: 'POST', body: JSON.stringify(body) }); },
    put(path, body) { return this.request(path, { method: 'PUT', body: JSON.stringify(body) }); }
};

function showToast(message, type = 'info') {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 300); }, 3000);
}

function formatMoney(amount) {
    return '₦' + Number(amount).toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function getUser() {
    const user = localStorage.getItem('rtg_user');
    return user ? JSON.parse(user) : null;
}

function requireDriver() {
    const user = getUser();
    if (!user || user.role !== 'driver') {
        window.location.href = '/driver/login.html';
        return false;
    }
    return true;
}
