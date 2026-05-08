const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const { requireRole } = require('../middleware/role');
const deliveryController = require('../controllers/deliveryController');

router.post('/assign', authenticate, requireRole('admin'), deliveryController.assign);
router.put('/:id/status', authenticate, requireRole('driver'), deliveryController.updateStatus);
router.post('/:id/proof', authenticate, requireRole('driver'), deliveryController.uploadProof);
router.post('/location', authenticate, requireRole('driver'), deliveryController.updateLocation);
router.get('/track/:id', authenticate, deliveryController.trackDelivery);
router.get('/my-deliveries', authenticate, requireRole('driver'), deliveryController.driverList);

module.exports = router;
