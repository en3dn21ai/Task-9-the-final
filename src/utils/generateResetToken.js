const crypto = require('crypto');

// Generates a random 32-byte hex string
const generateResetToken = () => {
  return crypto.randomBytes(32).toString('hex');
};

module.exports = generateResetToken;
