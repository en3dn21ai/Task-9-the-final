const { param, body } = require('express-validator');

// Validates that a token is present in the URL parameters (for email verify/reset password)
exports.tokenParamValidation = [
  param('token').notEmpty().withMessage('Token is missing'),
];

// Validates refresh token in body (if you choose to send it via body instead of cookie for some flows)
exports.refreshTokenValidation = [
  body('token').optional().notEmpty().withMessage('Refresh Token is required'),
];