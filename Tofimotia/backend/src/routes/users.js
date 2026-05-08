const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const userService = require('../services/userService');

// GET /api/v1/users/profile
router.get('/profile', authenticate, async (req, res, next) => {
  try {
    const profile = await userService.getProfile(req.user.id);
    res.json({ success: true, data: profile });
  } catch (err) { next(err); }
});

// PUT /api/v1/users/profile
router.put('/profile', authenticate, async (req, res, next) => {
  try {
    const profile = await userService.updateProfile(req.user.id, req.body);
    res.json({ success: true, data: profile });
  } catch (err) { next(err); }
});

// GET /api/v1/users/preferences
router.get('/preferences', authenticate, async (req, res, next) => {
  try {
    const prefs = await userService.getPreferences(req.user.id);
    res.json({ success: true, data: prefs });
  } catch (err) { next(err); }
});

// PUT /api/v1/users/preferences
router.put('/preferences', authenticate, async (req, res, next) => {
  try {
    const prefs = await userService.updatePreferences(req.user.id, req.body);
    res.json({ success: true, data: prefs });
  } catch (err) { next(err); }
});

module.exports = router;
