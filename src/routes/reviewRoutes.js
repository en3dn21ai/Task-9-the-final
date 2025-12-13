const express = require('express');
const router = express.Router();
const {
  updateReview,
  deleteReview
} = require('../controllers/reviewController');

const { protect } = require('../middlewares/authMiddleware');
const { runValidation } = require('../middlewares/validationMiddleware');
const { reviewValidation } = require('../validation/productValidation');

// Routes for /api/reviews
router.route('/:id')
  .put(protect, reviewValidation, runValidation, updateReview)
  .delete(protect, deleteReview);

module.exports = router;