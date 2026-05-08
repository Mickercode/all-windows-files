const { supabase } = require('../config/supabase');

async function authenticate(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ success: false, message: 'No token provided' });
    }

    const token = authHeader.split(' ')[1];

    try {
        // Verify the Supabase JWT and get the user
        const { data: { user: authUser }, error: authError } = await supabase.auth.getUser(token);

        if (authError || !authUser) {
            return res.status(401).json({ success: false, message: 'Invalid or expired token' });
        }

        // Fetch the public user record
        const { data: user, error: dbError } = await supabase
            .from('users')
            .select('id, name, email, phone, role, credit_limit, is_active')
            .eq('id', authUser.id)
            .single();

        if (dbError || !user) {
            return res.status(401).json({ success: false, message: 'User profile not found' });
        }

        if (!user.is_active) {
            return res.status(403).json({ success: false, message: 'Account is deactivated' });
        }

        req.user = user;
        next();
    } catch (err) {
        return res.status(401).json({ success: false, message: 'Authentication failed' });
    }
}

module.exports = { authenticate };
