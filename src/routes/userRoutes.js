const express = require('express');
const router = express.Router();
const {
  getUserProfile,
  updateUserProfile,
  updateUserAddress,
  getAllUsers,
  updateUserRole
} = require('../controllers/userController');

const { protect, admin } = require('../middlewares/authMiddleware');
const { runValidation } = require('../middlewares/validationMiddleware');
const { 
  updateProfileValidation, 
  addressValidation 
} = require('../validation/userValidation');

// User Profile Routes
router.route('/profile')
  .get(protect, getUserProfile)
  .put(protect, updateProfileValidation, runValidation, updateUserProfile);

// Address Route
router.route('/address')
  .put(protect, addressValidation, runValidation, updateUserAddress);

// Admin Routes (Get all users, Update role)
router.get('/admin/all', protect, admin, getAllUsers);
router.put('/:id/role', protect, admin, updateUserRole);

module.exports = router;