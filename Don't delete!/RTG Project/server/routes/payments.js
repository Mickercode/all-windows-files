const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const paymentController = require('../controllers/paymentController');

router.post('/initiate', authenticate, paymentController.initiate);
router.post('/webhook', paymentController.webhook);
router.post('/verify', authenticate, paymentController.verify);

module.exports = router;
