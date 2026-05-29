const express = require('express');
const productController = require('../controllers/productController');
const authController = require('../controllers/authController');

const router = express.Router();

router.get('/', productController.getAllProducts);
router.get('/:idOrSlug', productController.getProduct);

router.use(authController.protect, authController.restrictTo('admin', 'seller'));

router.post('/', productController.createProduct);
router.route('/:id')
    .patch(productController.updateProduct)
    .delete(productController.deleteProduct);

module.exports = router;
