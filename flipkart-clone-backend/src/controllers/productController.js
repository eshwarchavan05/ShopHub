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

// ── Seller / admin ──

const EDITABLE_FIELDS = [
    'name', 'description', 'shortDescription', 'price', 'mrp', 'category', 'subCategory',
    'brand', 'images', 'specifications', 'variants', 'features', 'tags', 'stock',
    'isActive', 'isFeatured', 'isCodAvailable', 'isReturnable', 'returnPeriod', 'warranty', 'gstRate'
];

const pick = (obj, fields) =>
    fields.reduce((acc, f) => (obj[f] !== undefined ? { ...acc, [f]: obj[f] } : acc), {});

const canEdit = (user, product) =>
    user.role === 'admin' || product.seller._id.toString() === user._id.toString();

exports.createProduct = catchAsync(async (req, res, next) => {
    const product = await Product.create({
        ...pick(req.body, EDITABLE_FIELDS),
        seller: req.user._id
    });

    res.status(201).json({
        status: 'success',
        data: { product }
    });
});

exports.updateProduct = catchAsync(async (req, res, next) => {
    const product = await Product.findById(req.params.id);
    if (!product) return next(new AppError('Product not found', 404));
    if (!canEdit(req.user, product)) {
        return next(new AppError('You can only edit your own products', 403));
    }

    // save() (not findByIdAndUpdate) so slug/discount hooks run
    Object.assign(product, pick(req.body, EDITABLE_FIELDS));
    await product.save();

    res.status(200).json({
        status: 'success',
        data: { product }
    });
});

// Soft delete: keeps old orders pointing at a real product
exports.deleteProduct = catchAsync(async (req, res, next) => {
    const product = await Product.findById(req.params.id);
    if (!product) return next(new AppError('Product not found', 404));
    if (!canEdit(req.user, product)) {
        return next(new AppError('You can only delete your own products', 403));
    }

    product.isActive = false;
    await product.save();

    res.status(204).json({ status: 'success', data: null });
});
