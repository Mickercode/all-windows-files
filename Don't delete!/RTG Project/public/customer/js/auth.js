// Redirect user to the right place based on role
function redirectToDashboard(role) {
    switch (role) {
        case 'admin':  window.location.href = '/admin/'; break;
        case 'driver': window.location.href = '/driver/'; break;
        default:       window.location.href = '/dashboard.html'; break;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // If already logged in, redirect to dashboard
    const user = getUser();
    if (user) {
        redirectToDashboard(user.role);
        return;
    }

    // Register form
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;
            const btn = registerForm.querySelector('button[type="submit"]');

            btn.disabled = true;
            btn.textContent = 'Creating account...';

            const result = await api.post('/auth/register', { name, email, password });

            if (result && result.success) {
                if (result.data.session) session.set(result.data.session);
                localStorage.setItem('rtg_user', JSON.stringify(result.data.user));
                showToast('Account created!', 'success');
                redirectToDashboard(result.data.user.role);
            } else {
                showToast(result?.message || 'Registration failed', 'error');
                btn.disabled = false;
                btn.textContent = 'Create Account';
            }
        });
    }

    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;
            const btn = loginForm.querySelector('button[type="submit"]');

            btn.disabled = true;
            btn.textContent = 'Signing in...';

            const result = await api.post('/auth/login', { email, password });

            if (result && result.success) {
                if (result.data.session) session.set(result.data.session);
                localStorage.setItem('rtg_user', JSON.stringify(result.data.user));
                showToast('Welcome back!', 'success');
                redirectToDashboard(result.data.user.role);
            } else {
                showToast(result?.message || 'Login failed', 'error');
                btn.disabled = false;
                btn.textContent = 'Sign In';
            }
        });
    }

    // Forgot password form
    const forgotForm = document.getElementById('forgotForm');
    if (forgotForm) {
        forgotForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value.trim();
            const btn = forgotForm.querySelector('button[type="submit"]');

            btn.disabled = true;
            btn.textContent = 'Sending...';

            const result = await api.post('/auth/forgot-password', { email });

            if (result && result.success) {
                showToast('Check your email for a reset link', 'success');
            } else {
                showToast(result?.message || 'Failed to send reset email', 'error');
            }

            btn.disabled = false;
            btn.textContent = 'Send Reset Link';
        });
    }
});
