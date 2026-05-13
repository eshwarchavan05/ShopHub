const { body, validationResult } = require('express-validator');
const AppError = require('../utils/AppError');

// Turns express-validator results into a single 400 AppError
const handleErrors = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return next(new AppError(errors.array().map(e => e.msg).join('. '), 400));
    }
    next();
};

exports.validateSignup = [
    body('name').trim().notEmpty().withMessage('Name is required')
        .isLength({ max: 50 }).withMessage('Name cannot exceed 50 characters'),
    body('email').trim().isEmail().withMessage('Please provide a valid email').normalizeEmail(),
    body('mobile').optional({ values: 'falsy' }).matches(/^[0-9]{10}$/)
        .withMessage('Mobile number must be 10 digits'),
    body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
    body('passwordConfirm').custom((value, { req }) => value === req.body.password)
        .withMessage('Passwords do not match'),
    handleErrors
];

exports.validateLogin = [
    body('email').trim().isEmail().withMessage('Please provide a valid email').normalizeEmail(),
    body('password').notEmpty().withMessage('Password is required'),
    handleErrors
];

exports.handleErrors = handleErrors;
