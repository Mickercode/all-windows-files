const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const { prisma } = require('../config/database');

// GET /api/v1/notifications — get user's notifications
router.get('/', authenticate, async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: { profileData: true },
    });
    const notifications = user?.profileData?.notifications || [];
    const unreadCount = notifications.filter(n => !n.read).length;
    res.json({ success: true, data: { notifications, unreadCount } });
  } catch (err) { next(err); }
});

// PUT /api/v1/notifications/read-all — mark all as read
router.put('/read-all', authenticate, async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.user.id } });
    const profileData = user.profileData || {};
    const notifications = (profileData.notifications || []).map(n => ({ ...n, read: true }));
    profileData.notifications = notifications;
    await prisma.user.update({ where: { id: req.user.id }, data: { profileData } });
    res.json({ success: true, message: 'All notifications marked as read' });
  } catch (err) { next(err); }
});

// PUT /api/v1/notifications/:id/read — mark one as read
router.put('/:id/read', authenticate, async (req, res, next) => {
  try {
    const notifId = parseInt(req.params.id);
    const user = await prisma.user.findUnique({ where: { id: req.user.id } });
    const profileData = user.profileData || {};
    const notifications = (profileData.notifications || []).map(n =>
      n.id === notifId ? { ...n, read: true } : n
    );
    profileData.notifications = notifications;
    await prisma.user.update({ where: { id: req.user.id }, data: { profileData } });
    res.json({ success: true, message: 'Notification marked as read' });
  } catch (err) { next(err); }
});

// DELETE /api/v1/notifications/clear — clear all notifications
router.delete('/clear', authenticate, async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.user.id } });
    const profileData = { ...(user.profileData || {}), notifications: [] };
    await prisma.user.update({ where: { id: req.user.id }, data: { profileData } });
    res.json({ success: true, message: 'Notifications cleared' });
  } catch (err) { next(err); }
});

module.exports = router;
