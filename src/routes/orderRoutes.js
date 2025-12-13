const express = require('express');
const router = express.Router();
const {
  createOrder,
  getOrderById,
  getMyOrders,
  getAllOrders,
  updateOrderStatus
} = require('../controllers/orderController');

const { protect, admin } = require('../middlewares/authMiddleware');
const { runValidation } = require('../middlewares/validationMiddleware');
const { orderValidation } = require('../validation/orderValidation');

// General Order Routes
router.route('/')
  .post(protect, orderValidation, runValidation, createOrder)
  .get(protect, getMyOrders);

// Admin Order Routes
router.get('/admin/all', protect, admin, getAllOrders);
router.put('/:id/status', protect, admin, updateOrderStatus);

router.route('/:id')
  .get(protect, getOrderById);

module.exports = router;
