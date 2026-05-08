const { supabase } = require('../config/supabase');

function generateOtp() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

async function createOtp(phone) {
    const code = generateOtp();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    // Invalidate previous unused OTPs for this phone
    await supabase
        .from('otps')
        .update({ used: true })
        .eq('phone', phone)
        .eq('used', false);

    const { data, error } = await supabase
        .from('otps')
        .insert({ phone, code, expires_at: expiresAt })
        .select()
        .single();

    if (error) throw new Error('Failed to create OTP');

    return code;
}

async function verifyOtp(phone, code) {
    const { data, error } = await supabase
        .from('otps')
        .select('*')
        .eq('phone', phone)
        .eq('code', code)
        .eq('used', false)
        .gte('expires_at', new Date().toISOString())
        .order('created_at', { ascending: false })
        .limit(1)
        .single();

    if (error || !data) {
        return false;
    }

    // Mark OTP as used
    await supabase
        .from('otps')
        .update({ used: true })
        .eq('id', data.id);

    return true;
}

module.exports = { createOtp, verifyOtp };
