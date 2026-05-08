const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY || 'placeholder';
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || 'placeholder';

// Service role client — for data operations (bypasses RLS)
const supabase = createClient(supabaseUrl, supabaseServiceKey);

// Anon client — for auth operations (respects RLS, used for signIn/signUp)
const supabaseAuth = createClient(supabaseUrl, supabaseAnonKey);

module.exports = { supabase, supabaseAuth };
