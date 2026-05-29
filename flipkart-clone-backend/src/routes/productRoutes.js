const express = require('express');
const productController = require('../controllers/productController');

const router = express.Router();

router.get('/', productController.getAllProducts);
router.get('/:idOrSlug', productController.getProduct);

module.exports = router;
