const express = require('express');
const cartController = require('../controllers/cartController');
const authController = require('../controllers/authController');

const router = express.Router();

router.use(authController.protect); // Protect all routes

router.route('/')
    .get(cartController.getCart)
    .post(cartController.addToCart)
    .patch(cartController.updateCartItem)
    .delete(cartController.clearCart);

router.route('/:productId')
    .delete(cartController.removeFromCart);

module.exports = router;
