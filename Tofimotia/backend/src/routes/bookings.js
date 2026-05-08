const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/auth');
const bookingService = require('../services/bookingService');

// POST /api/v1/bookings — create booking (user/admin)
router.post('/', authenticate, authorize('USER', 'ADMIN'), async (req, res, next) => {
  try {
    const booking = await bookingService.createBooking(req.user.id, req.body);
    res.status(201).json({ success: true, data: booking });
  } catch (err) { next(err); }
});

// GET /api/v1/bookings/my-bookings — user's bookings
router.get('/my-bookings', authenticate, async (req, res, next) => {
  try {
    const bookings = await bookingService.getUserBookings(req.user.id);
    res.json({ success: true, data: bookings });
  } catch (err) { next(err); }
});

// GET /api/v1/bookings/venue/:venueId — vendor views venue bookings
router.get('/venue/:venueId', authenticate, authorize('VENDOR', 'ADMIN'), async (req, res, next) => {
  try {
    const bookings = await bookingService.getVenueBookings(parseInt(req.params.venueId), req.user.id);
    res.json({ success: true, data: bookings });
  } catch (err) { next(err); }
});

// GET /api/v1/bookings/:id
router.get('/:id', authenticate, async (req, res, next) => {
  try {
    const booking = await bookingService.getBookingById(parseInt(req.params.id));
    res.json({ success: true, data: booking });
  } catch (err) { next(err); }
});

// PUT /api/v1/bookings/:id/status — vendor updates status
router.put('/:id/status', authenticate, authorize('VENDOR', 'ADMIN'), async (req, res, next) => {
  try {
    const booking = await bookingService.updateBookingStatus(
      parseInt(req.params.id), req.body.status, req.user.id
    );
    res.json({ success: true, data: booking });
  } catch (err) { next(err); }
});

module.exports = router;
