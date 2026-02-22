const express = require('express');
const orderController = require('../controllers/orderController');
const authController = require('../controllers/authController');

const router = express.Router();

router.use(authController.protect); // Protect all routes

router.route('/')
    .post(orderController.createOrder);

router.route('/myorders')
    .get(orderController.getMyOrders);

router.route('/:id')
    .get(orderController.getOrderById);

router.route('/:id/pay')
    .put(orderController.updateOrderToPaid);

module.exports = router;
