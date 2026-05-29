const mongoose = require('mongoose');
const Product = require('../models/Product');
const APIFeatures = require('../utils/apiFeatures');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');

exports.getAllProducts = catchAsync(async (req, res, next) => {
    const baseFilter = { isActive: true };

    const features = new APIFeatures(Product.find(baseFilter), req.query)
        .filter()
        .search()
        .sort()
        .limitFields()
        .paginate();

    const countQuery = new APIFeatures(Product.find(baseFilter), req.query).filter().search();

    const [products, total] = await Promise.all([
        features.query,
        Product.countDocuments(countQuery.query.getFilter())
    ]);

    res.status(200).json({
        status: 'success',
        results: products.length,
        total,
        page: features.page,
        pages: Math.ceil(total / features.limit),
        data: { products }
    });
});

// Accepts either an ObjectId or a slug so product URLs can be pretty
exports.getProduct = catchAsync(async (req, res, next) => {
    const { idOrSlug } = req.params;
    const query = mongoose.isValidObjectId(idOrSlug) ? { _id: idOrSlug } : { slug: idOrSlug };

    const product = await Product.findOne({ ...query, isActive: true });

    if (!product) {
        return next(new AppError('Product not found', 404));
    }

    res.status(200).json({
        status: 'success',
        data: { product }
    });
});
