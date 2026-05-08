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
                window.location.href = '/login.html';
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
    put(path, body) { return this.request(path, { method: 'PUT', body: JSON.stringify(body) }); },
    delete(path) { return this.request(path, { method: 'DELETE' }); },
    upload(path, formData) {
        return this.request(path, { method: 'POST', body: formData, headers: { 'Authorization': `Bearer ${localStorage.getItem('rtg_token')}` } });
    }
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

function formatDate(dateStr) {
    return new Date(dateStr).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' });
}

function getUser() {
    const user = localStorage.getItem('rtg_user');
    return user ? JSON.parse(user) : null;
}

function requireAdmin() {
    const user = getUser();
    if (!user || user.role !== 'admin') {
        window.location.href = '/login.html';
        return false;
    }
    return true;
}

function showModal(title, bodyHtml, footerHtml) {
    document.querySelectorAll('.modal-overlay').forEach(m => m.remove());
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
        <div class="modal">
            <div class="modal__header">
                <h3 class="modal__title">${title}</h3>
                <button class="modal__close" onclick="this.closest('.modal-overlay').remove()">&times;</button>
            </div>
            <div class="modal__body">${bodyHtml}</div>
            ${footerHtml ? `<div class="modal__footer">${footerHtml}</div>` : ''}
        </div>
    `;
    overlay.addEventListener('click', (e) => { if (e.target === overlay) overlay.remove(); });
    document.body.appendChild(overlay);
    return overlay;
}

function closeModal() {
    document.querySelectorAll('.modal-overlay').forEach(m => m.remove());
}

// Sidebar toggle for mobile
document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('.sidebar-toggle');
    const sidebar = document.querySelector('.sidebar');
    if (toggle && sidebar) {
        toggle.addEventListener('click', () => sidebar.classList.toggle('sidebar--open'));
    }
});
