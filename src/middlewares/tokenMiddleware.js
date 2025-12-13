const Token = require('../models/Token');
const asyncHandler = require('../utils/asyncHandler');
const crypto = require('crypto');

exports.verifyResetToken = asyncHandler(async (req, res, next) => {
  const { token } = req.params;

  if (!token) {
    res.status(400);
    throw new Error('Invalid token');
  }

  // Hash the token from the URL to compare with the DB
  const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

  const tokenDoc = await Token.findOne({
    token: hashedToken,
    type: 'resetPassword',
    expiresAt: { $gt: Date.now() } // Ensure it is not expired
  });

  if (!tokenDoc) {
    res.status(400);
    throw new Error('Invalid or expired password reset token');
  }

  // Attach token doc to request for use in controller
  req.tokenDoc = tokenDoc;
  next();
});