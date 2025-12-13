const { body } = require('express-validator');

exports.orderValidation = [
  body('items').isArray({ min: 1 }).withMessage('Order items must be a non-empty array'),
  body('items.*.product').notEmpty().withMessage('Product ID is required for each item'),
  body('items.*.quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
  
  body('shippingAddress.street').notEmpty().withMessage('Street is required'),
  body('shippingAddress.city').notEmpty().withMessage('City is required'),
  body('shippingAddress.state').notEmpty().withMessage('State is required'),
  body('shippingAddress.zipCode').notEmpty().withMessage('Zip Code is required'),
  body('shippingAddress.country').notEmpty().withMessage('Country is required'),
  
  body('paymentMethod').notEmpty().withMessage('Payment method is required'),
  body('totalPrice').isNumeric().withMessage('Total price must be a number'),
];