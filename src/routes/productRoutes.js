const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  getCategories,
  createProductReview // Implemented in productController previously
} = require('../controllers/productController');

const { getProductReviews } = require('../controllers/reviewController');

const { protect, admin } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware'); // For image uploads
const { runValidation } = require('../middlewares/validationMiddleware');
const { productValidation, reviewValidation } = require('../validation/productValidation');

// Categories
router.get('/categories', getCategories);

// Reviews for a specific product
router.route('/:id/reviews')
  .get(getProductReviews)
  .post(protect, upload.array('images', 3), reviewValidation, runValidation, createProductReview);

// Product CRUD
router.route('/')
  .get(getProducts)
  .post(protect, admin, upload.array('images', 5), productValidation, runValidation, createProduct);

router.route('/:id')
  .get(getProduct)
  .put(protect, admin, upload.array('images', 5), updateProduct)
  .delete(protect, admin, deleteProduct);

module.exports = router;