const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/auth');
const vendorService = require('../services/vendorService');
const venueService = require('../services/venueService');
const bookingService = require('../services/bookingService');

// All vendor routes require VENDOR role
router.use(authenticate, authorize('VENDOR', 'ADMIN'));

// ============ Profile / Info (Architecture §10) ============

// GET /api/v1/vendor/profile
router.get('/profile', async (req, res, next) => {
  try {
    const data = await vendorService.getVendorInfo(req.user.id);
    res.json({ success: true, data });
  } catch (err) { next(err); }
});

// PUT /api/v1/vendor/profile
router.put('/profile', async (req, res, next) => {
  try {
    const data = await vendorService.createOrUpdateVendorInfo(req.user.id, req.body);
    res.json({ success: true, data });
  } catch (err) { next(err); }
});

// ============ Venues (Architecture §10, §16) ============

// GET /api/v1/vendor/venues
router.get('/venues', async (req, res, next) => {
  try {
    const data = await venueService.getVenuesByVendor(req.user.id);
    res.json({ success: true, data });
  } catch (err) { next(err); }
});

// POST /api/v1/vendor/venues
router.post('/venues', async (req, res, next) => {
  try {
    const data = await venueService.createVenue(req.user.id, req.body);
    res.status(201).json({ success: true, data });
  } catch (err) { next(err); }
});

// PUT /api/v1/vendor/venues/:id
router.put('/venues/:id', async (req, res, next) => {
  try {
    const data = await venueService.updateVenue(parseInt(req.params.id), req.user.id, req.body);
    res.json({ success: true, data });
  } catch (err) { next(err); }
});

// DELETE /api/v1/vendor/venues/:id
router.delete('/venues/:id', async (req, res, next) => {
  try {
    await venueService.deleteVenue(parseInt(req.params.id), req.user.id);
    res.json({ success: true, message: 'Venue deleted' });
  } catch (err) { next(err); }
});

// ============ Bookings (Architecture §10, §16) ============

// GET /api/v1/vendor/bookings/calendar
router.get('/bookings/calendar', async (req, res, next) => {
  try {
    const { startDate, endDate } = req.query;
    const data = await vendorService.getBookingCalendar(req.user.id, startDate, endDate);
    res.json({ success: true, data });
  } catch (err) { next(err); }
});

// GET /api/v1/vendor/bookings/requests — pending bookings
router.get('/bookings/requests', async (req, res, next) => {
  try {
    const venues = await venueService.getVenuesByVendor(req.user.id);
    const allBookings = [];
    for (const venue of venues) {
      const bookings = await bookingService.getVenueBookings(venue.id, req.user.id);
      allBookings.push(...bookings.filter((b) => b.status === 'PENDING'));
    }
    res.json({ success: true, data: allBookings });
  } catch (err) { next(err); }
});

// GET /api/v1/vendor/bookings/history
router.get('/bookings/history', async (req, res, next) => {
  try {
    const venues = await venueService.getVenuesByVendor(req.user.id);
    const allBookings = [];
    for (const venue of venues) {
      const bookings = await bookingService.getVenueBookings(venue.id, req.user.id);
      allBookings.push(...bookings);
    }
    res.json({ success: true, data: allBookings });
  } catch (err) { next(err); }
});

// ============ Analytics (Architecture §10, §15) ============

// GET /api/v1/vendor/analytics/revenue
router.get('/analytics/revenue', async (req, res, next) => {
  try {
    const data = await vendorService.getVendorRevenue(req.user.id);
    res.json({ success: true, data });
  } catch (err) { next(err); }
});

// GET /api/v1/vendor/analytics/performance
router.get('/analytics/performance', async (req, res, next) => {
  try {
    const data = await vendorService.getVendorPerformance(req.user.id);
    res.json({ success: true, data });
  } catch (err) { next(err); }
});

// GET /api/v1/vendor/analytics/customer-insights
router.get('/analytics/customer-insights', async (req, res, next) => {
  try {
    const data = await vendorService.getCustomerInsights(req.user.id);
    res.json({ success: true, data });
  } catch (err) { next(err); }
});

module.exports = router;
