const API_BASE = '/api';

// Session management — stores Supabase access_token and refresh_token
const session = {
    get() {
        const s = localStorage.getItem('rtg_session');
        return s ? JSON.parse(s) : null;
    },
    set(sessionData) {
        if (sessionData) {
            localStorage.setItem('rtg_session', JSON.stringify(sessionData));
            localStorage.setItem('rtg_token', sessionData.access_token);
        }
    },
    clear() {
        localStorage.removeItem('rtg_session');
        localStorage.removeItem('rtg_token');
        localStorage.removeItem('rtg_user');
    },
    getToken() {
        const s = this.get();
        return s ? s.access_token : localStorage.getItem('rtg_token');
    }
};

const api = {
    async request(path, options = {}) {
        const token = session.getToken();
        const headers = options.headers || {};

        if (!(options.body instanceof FormData)) {
            headers['Content-Type'] = 'application/json';
        }
        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        try {
            const res = await fetch(`${API_BASE}${path}`, { ...options, headers });

            if (res.status === 401) {
                // Try to refresh the session before giving up
                const refreshed = await this.refreshSession();
                if (refreshed) {
                    // Retry the request with new token
                    headers['Authorization'] = `Bearer ${session.getToken()}`;
                    const retryRes = await fetch(`${API_BASE}${path}`, { ...options, headers });
                    return await retryRes.json();
                }

                session.clear();
                window.location.href = '/login.html';
                return null;
            }

            return await res.json();
        } catch (err) {
            console.error('API Error:', err);
            return { success: false, message: 'Network error. Please try again.' };
        }
    },

    async refreshSession() {
        const s = session.get();
        if (!s || !s.refresh_token) return false;

        try {
            const res = await fetch(`${API_BASE}/auth/refresh`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ refresh_token: s.refresh_token })
            });

            const data = await res.json();
            if (data.success && data.data?.session) {
                session.set(data.data.session);
                return true;
            }
            return false;
        } catch {
            return false;
        }
    },

    get(path) { return this.request(path); },
    post(path, body) { return this.request(path, { method: 'POST', body: JSON.stringify(body) }); },
    put(path, body) { return this.request(path, { method: 'PUT', body: JSON.stringify(body) }); },
    patch(path, body) { return this.request(path, { method: 'PATCH', body: JSON.stringify(body) }); },
    delete(path) { return this.request(path, { method: 'DELETE' }); }
};

// Toast notifications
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
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function formatMoney(amount) {
    return '₦' + Number(amount).toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function formatDate(dateStr) {
    return new Date(dateStr).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' });
}

function getUser() {
    const user = localStorage.getItem('rtg_user');
    return user ? JSON.parse(user) : null;
}

function requireAuth() {
    if (!getUser()) {
        window.location.href = '/login.html';
        return false;
    }
    return true;
}

function updateCartBadge() {
    const badge = document.querySelector('.header__cart-count');
    if (badge) {
        const cart = JSON.parse(localStorage.getItem('rtg_cart') || '[]');
        const count = cart.reduce((sum, item) => sum + item.quantity, 0);
        badge.textContent = count;
        badge.style.display = count > 0 ? 'flex' : 'none';
    }
}
