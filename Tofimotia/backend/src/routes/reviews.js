const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const { authenticate } = require('../middleware/auth');
const reviewService = require('../services/reviewService');

// POST /api/v1/reviews — create a review
router.post('/', authenticate, [
  body('bookingId').isInt(),
  body('rating').isInt({ min: 1, max: 5 }),
  body('comment').optional().trim(),
], async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    const review = await reviewService.createReview(req.user.id, req.body);
    res.status(201).json({ success: true, data: review });
  } catch (err) { next(err); }
});

// GET /api/v1/reviews/venue/:venueId — public
router.get('/venue/:venueId', async (req, res, next) => {
  try {
    const reviews = await reviewService.getVenueReviews(parseInt(req.params.venueId));
    res.json({ success: true, data: reviews });
  } catch (err) { next(err); }
});

// GET /api/v1/reviews/my-reviews
router.get('/my-reviews', authenticate, async (req, res, next) => {
  try {
    const reviews = await reviewService.getUserReviews(req.user.id);
    res.json({ success: true, data: reviews });
  } catch (err) { next(err); }
});

// DELETE /api/v1/reviews/:id
router.delete('/:id', authenticate, async (req, res, next) => {
  try {
    await reviewService.deleteReview(parseInt(req.params.id), req.user.id);
    res.json({ success: true, message: 'Review deleted' });
  } catch (err) { next(err); }
});

module.exports = router;
