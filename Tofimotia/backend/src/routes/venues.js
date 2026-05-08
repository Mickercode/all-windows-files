const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/auth');
const venueService = require('../services/venueService');

// GET /api/v1/venues — public
router.get('/', async (req, res, next) => {
  try {
    const venues = await venueService.getAllVenues();
    res.json({ success: true, data: venues });
  } catch (err) { next(err); }
});

// GET /api/v1/venues/search — public
router.get('/search', async (req, res, next) => {
  try {
    const venues = await venueService.searchVenues(req.query);
    res.json({ success: true, data: venues });
  } catch (err) { next(err); }
});

// GET /api/v1/venues/my-venues — vendor only
router.get('/my-venues', authenticate, authorize('VENDOR', 'ADMIN'), async (req, res, next) => {
  try {
    const venues = await venueService.getVenuesByVendor(req.user.id);
    res.json({ success: true, data: venues });
  } catch (err) { next(err); }
});

// GET /api/v1/venues/availability/:venueId — public
router.get('/availability/:venueId', async (req, res, next) => {
  try {
    const { startDatetime, endDatetime } = req.query;
    const available = await venueService.checkAvailability(
      parseInt(req.params.venueId), startDatetime, endDatetime
    );
    res.json({ success: true, data: { available } });
  } catch (err) { next(err); }
});

// GET /api/v1/venues/:id — public
router.get('/:id', async (req, res, next) => {
  try {
    const venue = await venueService.getVenueById(parseInt(req.params.id));
    res.json({ success: true, data: venue });
  } catch (err) { next(err); }
});

// POST /api/v1/venues — vendor/admin
router.post('/', authenticate, authorize('VENDOR', 'ADMIN'), async (req, res, next) => {
  try {
    const venue = await venueService.createVenue(req.user.id, req.body);
    res.status(201).json({ success: true, data: venue });
  } catch (err) { next(err); }
});

// PUT /api/v1/venues/:id — vendor/admin (owner only)
router.put('/:id', authenticate, authorize('VENDOR', 'ADMIN'), async (req, res, next) => {
  try {
    const venue = await venueService.updateVenue(parseInt(req.params.id), req.user.id, req.body);
    res.json({ success: true, data: venue });
  } catch (err) { next(err); }
});

// DELETE /api/v1/venues/:id — vendor/admin (owner only)
router.delete('/:id', authenticate, authorize('VENDOR', 'ADMIN'), async (req, res, next) => {
  try {
    await venueService.deleteVenue(parseInt(req.params.id), req.user.id);
    res.json({ success: true, message: 'Venue deleted' });
  } catch (err) { next(err); }
});

module.exports = router;
