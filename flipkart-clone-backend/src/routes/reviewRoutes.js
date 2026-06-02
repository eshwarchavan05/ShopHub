const express = require('express');
const reviewController = require('../controllers/reviewController');
const authController = require('../controllers/authController');

const router = express.Router();

router.get('/product/:productId', reviewController.getProductReviews);

router.use(authController.protect);

router.post('/product/:productId', reviewController.createReview);
router.delete('/:id', reviewController.deleteReview);

module.exports = router;
