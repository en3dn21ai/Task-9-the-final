const { param, body } = require('express-validator');

exports.tokenParamValidation = [
  param('token').notEmpty().withMessage('Token is missing'),
];

exports.refreshTokenValidation = [
  body('token').optional().notEmpty().withMessage('Refresh Token is required'),
];
