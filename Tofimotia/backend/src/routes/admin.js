const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/auth');
const adminService = require('../services/adminService');

// All admin routes require ADMIN role
router.use(authenticate, authorize('ADMIN'));

// ============ Analytics (Architecture §9, §14) ============

// GET /api/v1/admin/analytics/revenue
router.get('/analytics/revenue', async (req, res, next) => {
  try {
    const data = await adminService.getRevenueAnalytics();
    res.json({ success: true, data });
  } catch (err) { next(err); }
});

// GET /api/v1/admin/analytics/bookings
router.get('/analytics/bookings', async (req, res, next) => {
  try {
    const data = await adminService.getBookingAnalytics();
    res.json({ success: true, data });
  } catch (err) { next(err); }
});

// GET /api/v1/admin/analytics/user-growth
router.get('/analytics/user-growth', async (req, res, next) => {
  try {
    const data = await adminService.getUserGrowth();
    res.json({ success: true, data });
  } catch (err) { next(err); }
});

// ============ User Management ============

// GET /api/v1/admin/management/users
router.get('/management/users', async (req, res, next) => {
  try {
    const data = await adminService.listUsers(req.query);
    res.json({ success: true, data });
  } catch (err) { next(err); }
});

// GET /api/v1/admin/management/users/:id
router.get('/management/users/:id', async (req, res, next) => {
  try {
    const data = await adminService.getUserDetails(parseInt(req.params.id));
    res.json({ success: true, data });
  } catch (err) { next(err); }
});

// PUT /api/v1/admin/management/users/:id/role
router.put('/management/users/:id/role', async (req, res, next) => {
  try {
    const data = await adminService.updateUserRole(parseInt(req.params.id), req.body.role);
    await adminService.logAction(req.user.id, 'UPDATE_ROLE', 'USER', parseInt(req.params.id), req.body);
    res.json({ success: true, data });
  } catch (err) { next(err); }
});

// ============ Vendor Management ============

// GET /api/v1/admin/management/vendors/applications
router.get('/management/vendors/applications', async (req, res, next) => {
  try {
    const data = await adminService.getVendorApplications();
    res.json({ success: true, data });
  } catch (err) { next(err); }
});

// PUT /api/v1/admin/management/vendors/:id/verify
router.put('/management/vendors/:id/verify', async (req, res, next) => {
  try {
    const data = await adminService.verifyVendor(parseInt(req.params.id), req.body.status);
    await adminService.logAction(req.user.id, 'VERIFY_VENDOR', 'VENDOR_INFO', parseInt(req.params.id), req.body);
    res.json({ success: true, data });
  } catch (err) { next(err); }
});

// ============ Venue Management ============

// GET /api/v1/admin/management/venues/approvals
router.get('/management/venues/approvals', async (req, res, next) => {
  try {
    const data = await adminService.getVenueApprovals();
    res.json({ success: true, data });
  } catch (err) { next(err); }
});

// PUT /api/v1/admin/management/venues/:id/toggle
router.put('/management/venues/:id/toggle', async (req, res, next) => {
  try {
    const data = await adminService.toggleVenueActive(parseInt(req.params.id), req.body.isActive);
    await adminService.logAction(req.user.id, 'TOGGLE_VENUE', 'VENUE', parseInt(req.params.id), req.body);
    res.json({ success: true, data });
  } catch (err) { next(err); }
});

// ============ Support Tickets ============

// GET /api/v1/admin/support-tickets
router.get('/support-tickets', async (req, res, next) => {
  try {
    const data = await adminService.getSupportTickets(req.query);
    res.json({ success: true, data });
  } catch (err) { next(err); }
});

// PUT /api/v1/admin/support-tickets/:id/status
router.put('/support-tickets/:id/status', async (req, res, next) => {
  try {
    const data = await adminService.updateTicketStatus(parseInt(req.params.id), req.body.status);
    res.json({ success: true, data });
  } catch (err) { next(err); }
});

// ============ System Settings ============

// GET /api/v1/admin/settings
router.get('/settings', async (req, res, next) => {
  try {
    const data = await adminService.getSystemSettings();
    res.json({ success: true, data });
  } catch (err) { next(err); }
});

// PUT /api/v1/admin/settings/:key
router.put('/settings/:key', async (req, res, next) => {
  try {
    const data = await adminService.updateSystemSetting(req.params.key, req.body.value, req.user.id);
    res.json({ success: true, data });
  } catch (err) { next(err); }
});

module.exports = router;
