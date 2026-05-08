const { supabase } = require('../config/supabase');
const { success, error } = require('../utils/response');

// GET /api/credit - get current user's credit info
async function getBalance(req, res, next) {
    try {
        const userId = req.user.id;

        const { data: user } = await supabase
            .from('users')
            .select('credit_limit')
            .eq('id', userId)
            .single();

        const { data: credits } = await supabase
            .from('credits')
            .select('*')
            .eq('user_id', userId)
            .order('created_at', { ascending: false });

        const activeCredits = (credits || []).filter(c => ['active', 'overdue'].includes(c.status));
        const usedCredit = activeCredits.reduce((sum, c) => sum + Number(c.balance_remaining), 0);
        const availableCredit = Number(user.credit_limit) - usedCredit;

        return success(res, {
            credit_limit: Number(user.credit_limit),
            used_credit: usedCredit,
            available_credit: availableCredit,
            credits: credits || []
        });
    } catch (err) {
        next(err);
    }
}

// POST /api/credit/pay - make a credit payment
async function makePayment(req, res, next) {
    try {
        const { credit_id, amount } = req.body;

        if (!credit_id || !amount || amount <= 0) {
            return error(res, 'Credit ID and a positive amount are required');
        }

        const { data: credit, error: creditErr } = await supabase
            .from('credits')
            .select('*')
            .eq('id', credit_id)
            .eq('user_id', req.user.id)
            .in('status', ['active', 'overdue'])
            .single();

        if (creditErr || !credit) {
            return error(res, 'Credit record not found', 404);
        }

        if (amount > Number(credit.balance_remaining)) {
            return error(res, 'Amount exceeds balance remaining');
        }

        const newBalance = Number(credit.balance_remaining) - amount;
        const newStatus = newBalance <= 0 ? 'paid' : credit.status;

        await supabase
            .from('credits')
            .update({
                balance_remaining: newBalance,
                status: newStatus
            })
            .eq('id', credit_id);

        return success(res, {
            message: 'Payment recorded',
            new_balance: newBalance,
            status: newStatus
        });
    } catch (err) {
        next(err);
    }
}

// GET /api/credit/admin/:userId - admin view of user's credit
async function adminGetCredit(req, res, next) {
    try {
        const { userId } = req.params;

        const { data: user } = await supabase
            .from('users')
            .select('id, name, phone, credit_limit')
            .eq('id', userId)
            .single();

        if (!user) return error(res, 'User not found', 404);

        const { data: credits } = await supabase
            .from('credits')
            .select('*')
            .eq('user_id', userId)
            .order('created_at', { ascending: false });

        const activeCredits = (credits || []).filter(c => ['active', 'overdue'].includes(c.status));
        const usedCredit = activeCredits.reduce((sum, c) => sum + Number(c.balance_remaining), 0);

        return success(res, {
            user,
            credit_limit: Number(user.credit_limit),
            used_credit: usedCredit,
            available_credit: Number(user.credit_limit) - usedCredit,
            credits: credits || []
        });
    } catch (err) {
        next(err);
    }
}

// POST /api/credit/admin/set-limit
async function setLimit(req, res, next) {
    try {
        const { user_id, credit_limit } = req.body;

        if (!user_id || credit_limit === undefined || credit_limit < 0) {
            return error(res, 'User ID and a non-negative credit limit are required');
        }

        const { data, error: dbError } = await supabase
            .from('users')
            .update({ credit_limit })
            .eq('id', user_id)
            .select('id, name, phone, credit_limit')
            .single();

        if (dbError || !data) return error(res, 'Failed to update credit limit', 500);

        return success(res, {
            message: 'Credit limit updated',
            user: data
        });
    } catch (err) {
        next(err);
    }
}

module.exports = { getBalance, makePayment, adminGetCredit, setLimit };
