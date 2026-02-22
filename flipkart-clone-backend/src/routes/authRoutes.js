const express = require('express');
const authController = require('../controllers/authController');
const { validateSignup, validateLogin } = require('../middleware/validation');
const rateLimiter = require('../middleware/rateLimiter');

const router = express.Router();

router.post('/signup', validateSignup, authController.signup);
router.post('/login', rateLimiter.loginLimiter, validateLogin, authController.login);
router.get('/logout', authController.logout);
router.post('/forgot-password', authController.forgotPassword);
router.patch('/reset-password/:token', authController.resetPassword);

// Protected routes
router.use(authController.protect);
router.patch('/update-password', authController.updatePassword);
router.get('/verify-email/:token', authController.verifyEmail);
router.post('/resend-verification', authController.resendVerificationEmail);

module.exports = router;
