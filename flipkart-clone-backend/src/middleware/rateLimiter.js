const rateLimit = require('express-rate-limit');

exports.loginLimiter = rateLimit({
    max: 10,
    windowMs: 60 * 60 * 1000,
    message: 'Too many login attempts, please try again in an hour!'
});
