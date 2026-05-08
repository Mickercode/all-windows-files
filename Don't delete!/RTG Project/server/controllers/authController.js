const { supabase, supabaseAuth } = require('../config/supabase');
const { success, error } = require('../utils/response');
const { sendWelcomeEmail } = require('../services/emailService');

// POST /api/auth/register
async function register(req, res, next) {
    try {
        const { name, email, password } = req.body;

        if (!name || name.trim().length < 2) {
            return error(res, 'Name must be at least 2 characters');
        }
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return error(res, 'Valid email is required');
        }
        if (!password || password.length < 6) {
            return error(res, 'Password must be at least 6 characters');
        }

        // Create user via admin API (auto-confirms email)
        const { data: adminData, error: createError } = await supabase.auth.admin.createUser({
            email: email.toLowerCase().trim(),
            password,
            email_confirm: true,
            user_metadata: { name: name.trim() }
        });

        if (createError) {
            if (createError.message.includes('already been registered')) {
                return error(res, 'Email already registered', 409);
            }
            return error(res, createError.message, 400);
        }

        // Now sign them in to get a session
        const { data: signInData, error: signInError } = await supabaseAuth.auth.signInWithPassword({
            email: email.toLowerCase().trim(),
            password
        });

        if (signInError) {
            return error(res, 'Account created but login failed. Try signing in.', 500);
        }

        // Fetch the public user record (created by the trigger)
        const { data: publicUser } = await supabase
            .from('users')
            .select('id, name, email, role, credit_limit')
            .eq('id', adminData.user.id)
            .single();

        const userResponse = publicUser || {
            id: adminData.user.id,
            name: name.trim(),
            email: adminData.user.email,
            role: 'customer'
        };

        // Send welcome email (non-blocking)
        sendWelcomeEmail(userResponse.email, userResponse.name).catch(() => {});

        return success(res, {
            session: signInData.session,
            user: userResponse
        }, 201);
    } catch (err) {
        next(err);
    }
}

// POST /api/auth/login
async function login(req, res, next) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return error(res, 'Email and password are required');
        }

        const { data, error: authError } = await supabaseAuth.auth.signInWithPassword({
            email: email.toLowerCase().trim(),
            password
        });

        if (authError) {
            return error(res, 'Invalid email or password', 401);
        }

        // Fetch public user record
        const { data: publicUser } = await supabase
            .from('users')
            .select('id, name, email, role, credit_limit, is_active')
            .eq('id', data.user.id)
            .single();

        if (publicUser && !publicUser.is_active) {
            return error(res, 'Account is deactivated', 403);
        }

        return success(res, {
            session: data.session,
            user: publicUser || {
                id: data.user.id,
                email: data.user.email,
                role: 'customer'
            }
        });
    } catch (err) {
        next(err);
    }
}

// POST /api/auth/refresh
async function refreshToken(req, res, next) {
    try {
        const { refresh_token } = req.body;

        if (!refresh_token) {
            return error(res, 'Refresh token is required');
        }

        const { data, error: refreshError } = await supabaseAuth.auth.refreshSession({
            refresh_token
        });

        if (refreshError) {
            return error(res, 'Session expired. Please sign in again.', 401);
        }

        return success(res, { session: data.session });
    } catch (err) {
        next(err);
    }
}

// POST /api/auth/logout
async function logout(req, res, next) {
    try {
        return success(res, { message: 'Logged out' });
    } catch (err) {
        return success(res, { message: 'Logged out' });
    }
}

// POST /api/auth/forgot-password
async function forgotPassword(req, res, next) {
    try {
        const { email } = req.body;
        if (!email) return error(res, 'Email is required');

        await supabaseAuth.auth.resetPasswordForEmail(
            email.toLowerCase().trim(),
            { redirectTo: `${req.protocol}://${req.get('host')}/reset-password.html` }
        );

        return success(res, { message: 'If that email exists, a reset link has been sent.' });
    } catch (err) {
        next(err);
    }
}

// POST /api/auth/change-password (authenticated)
async function changePassword(req, res, next) {
    try {
        const { password } = req.body;
        if (!password || password.length < 6) {
            return error(res, 'Password must be at least 6 characters');
        }

        const { error: updateError } = await supabase.auth.admin.updateUserById(
            req.user.id,
            { password }
        );

        if (updateError) return error(res, updateError.message, 400);
        return success(res, { message: 'Password updated' });
    } catch (err) {
        next(err);
    }
}

// GET /api/auth/me (authenticated)
async function getMe(req, res, next) {
    try {
        return success(res, req.user);
    } catch (err) {
        next(err);
    }
}

module.exports = { register, login, refreshToken, logout, forgotPassword, changePassword, getMe };
