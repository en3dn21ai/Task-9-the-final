const express = require('express');
const router = express.Router();
const {
  register,
  login,
  logout,
  forgotPassword,
  resetPassword,
  updatePassword
} = require('../controllers/authController');

const { protect } = require('../middlewares/authMiddleware');
const { runValidation } = require('../middlewares/validationMiddleware');
const {
  registerValidation,
  loginValidation,
  forgotPasswordValidation,
  resetPasswordValidation
} = require('../validation/authValidation');

// Public Routes
router.post('/register', registerValidation, runValidation, register);
router.post('/login', loginValidation, runValidation, login);
router.post('/logout', logout);
router.post('/forgot-password', forgotPasswordValidation, runValidation, forgotPassword);
router.post('/reset-password/:token', resetPasswordValidation, runValidation, resetPassword);

// Protected Routes
router.put('/update-password', protect, updatePassword);

module.exports = router;