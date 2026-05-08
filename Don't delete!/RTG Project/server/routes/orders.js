const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const { requireRole } = require('../middleware/role');
const orderController = require('../controllers/orderController');

router.post('/', authenticate, requireRole('customer'), orderController.create);
router.get('/', authenticate, requireRole('customer', 'admin'), orderController.list);
router.get('/:id', authenticate, requireRole('customer', 'admin'), orderController.getById);

module.exports = router;
