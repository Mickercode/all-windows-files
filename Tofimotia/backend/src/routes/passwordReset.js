const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { prisma } = require('../config/database');

// POST /api/v1/auth/forgot-password — request reset token
router.post('/forgot-password', async (req, res, next) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ success: false, message: 'Email is required' });

    const user = await prisma.user.findUnique({ where: { email } });

    // Always return success to prevent email enumeration
    if (!user) {
      return res.json({ success: true, message: 'If an account exists, a reset link has been sent.' });
    }

    // Generate a short-lived reset token (15 min)
    const resetToken = jwt.sign(
      { userId: user.id, purpose: 'password_reset' },
      process.env.JWT_SECRET,
      { expiresIn: '15m' }
    );

    // Store token in profileData
    const profileData = { ...(user.profileData || {}), resetToken, resetTokenExpiry: Date.now() + 15 * 60 * 1000 };
    await prisma.user.update({ where: { id: user.id }, data: { profileData } });

    // In production, send this via email. For now, log it.
    console.log(`[PASSWORD RESET] Token for ${email}: ${resetToken}`);

    res.json({
      success: true,
      message: 'If an account exists, a reset link has been sent.',
      // Include token in dev mode for testing
      ...(process.env.NODE_ENV === 'development' ? { resetToken } : {}),
    });
  } catch (err) { next(err); }
});

// POST /api/v1/auth/reset-password — reset password with token
router.post('/reset-password', async (req, res, next) => {
  try {
    const { token, newPassword } = req.body;
    if (!token || !newPassword) {
      return res.status(400).json({ success: false, message: 'Token and new password are required' });
    }
    if (newPassword.length < 8) {
      return res.status(400).json({ success: false, message: 'Password must be at least 8 characters' });
    }

    // Verify token
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      return res.status(400).json({ success: false, message: 'Invalid or expired reset token' });
    }

    if (decoded.purpose !== 'password_reset') {
      return res.status(400).json({ success: false, message: 'Invalid token' });
    }

    const user = await prisma.user.findUnique({ where: { id: decoded.userId } });
    if (!user) return res.status(400).json({ success: false, message: 'Invalid token' });

    // Check if token matches stored token
    if (user.profileData?.resetToken !== token) {
      return res.status(400).json({ success: false, message: 'Token already used' });
    }

    // Update password and clear reset token
    const passwordHash = await bcrypt.hash(newPassword, 10);
    const profileData = { ...(user.profileData || {}) };
    delete profileData.resetToken;
    delete profileData.resetTokenExpiry;

    await prisma.user.update({
      where: { id: user.id },
      data: { passwordHash, profileData },
    });

    res.json({ success: true, message: 'Password reset successfully' });
  } catch (err) { next(err); }
});

module.exports = router;
