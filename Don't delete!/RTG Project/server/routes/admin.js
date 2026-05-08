const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const { requireRole } = require('../middleware/role');
const adminController = require('../controllers/adminController');

router.get('/dashboard', authenticate, requireRole('admin'), adminController.getStats);
router.get('/customers', authenticate, requireRole('admin'), adminController.listCustomers);
router.get('/drivers', authenticate, requireRole('admin'), adminController.listDrivers);
router.post('/users', authenticate, requireRole('admin'), adminController.createUser);

module.exports = router;
