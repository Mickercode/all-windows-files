const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const { requireRole } = require('../middleware/role');
const productController = require('../controllers/productController');

// Public routes
router.get('/', productController.list);
router.get('/categories', productController.getCategories);
router.get('/:id', productController.getById);

// Admin routes
router.post('/', authenticate, requireRole('admin'), productController.create);
router.put('/:id', authenticate, requireRole('admin'), productController.update);
router.delete('/:id', authenticate, requireRole('admin'), productController.deactivate);

module.exports = router;
