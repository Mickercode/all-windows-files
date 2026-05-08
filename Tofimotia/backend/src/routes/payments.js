const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/auth');
const paymentService = require('../services/paymentService');

// POST /api/v1/payments/initiate — user initiates payment
router.post('/initiate', authenticate, authorize('USER', 'ADMIN'), async (req, res, next) => {
  try {
    const result = await paymentService.initiatePayment(req.user.id, req.body);
    res.status(201).json({ success: true, data: result });
  } catch (err) { next(err); }
});

// GET /api/v1/payments/verify/:reference
router.get('/verify/:reference', authenticate, async (req, res, next) => {
  try {
    const result = await paymentService.verifyPayment(req.params.reference);
    res.json({ success: true, data: result });
  } catch (err) { next(err); }
});

// POST /api/v1/payments/:paymentId/refund — vendor/admin processes refund
router.post('/:paymentId/refund', authenticate, authorize('VENDOR', 'ADMIN'), async (req, res, next) => {
  try {
    const result = await paymentService.processRefund(parseInt(req.params.paymentId), req.body.reason);
    res.json({ success: true, data: result });
  } catch (err) { next(err); }
});

// GET /api/v1/payments/my-payments
router.get('/my-payments', authenticate, async (req, res, next) => {
  try {
    const payments = await paymentService.getUserPayments(req.user.id);
    res.json({ success: true, data: payments });
  } catch (err) { next(err); }
});

// GET /api/v1/payments/vendor-payments
router.get('/vendor-payments', authenticate, authorize('VENDOR', 'ADMIN'), async (req, res, next) => {
  try {
    const payments = await paymentService.getVendorPayments(req.user.id);
    res.json({ success: true, data: payments });
  } catch (err) { next(err); }
});

// GET /api/v1/payments/reference/:reference
router.get('/reference/:reference', authenticate, async (req, res, next) => {
  try {
    const payment = await paymentService.getPaymentByReference(req.params.reference);
    res.json({ success: true, data: payment });
  } catch (err) { next(err); }
});

module.exports = router;
