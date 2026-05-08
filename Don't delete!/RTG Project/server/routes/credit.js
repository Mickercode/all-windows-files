const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const { requireRole } = require('../middleware/role');
const creditController = require('../controllers/creditController');

router.get('/', authenticate, requireRole('customer'), creditController.getBalance);
router.post('/pay', authenticate, requireRole('customer'), creditController.makePayment);
router.get('/admin/:userId', authenticate, requireRole('admin'), creditController.adminGetCredit);
router.post('/admin/set-limit', authenticate, requireRole('admin'), creditController.setLimit);

module.exports = router;
