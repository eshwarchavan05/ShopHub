const Review = require('../models/Review');
const Product = require('../models/Product');
const Order = require('../models/Order');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');

exports.getProductReviews = catchAsync(async (req, res, next) => {
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(parseInt(req.query.limit, 10) || 10, 50);

    const reviews = await Review.find({ product: req.params.productId })
        .populate('user', 'name')
        .sort('-createdAt')
        .skip((page - 1) * limit)
        .limit(limit);

    res.status(200).json({
        status: 'success',
        results: reviews.length,
        data: { reviews }
    });
});

exports.createReview = catchAsync(async (req, res, next) => {
    const { productId } = req.params;
    const { rating, title, comment } = req.body;

    const product = await Product.findById(productId);
    if (!product) return next(new AppError('Product not found', 404));

    const existing = await Review.findOne({ product: productId, user: req.user._id });
    if (existing) return next(new AppError('You have already reviewed this product', 400));

    const purchased = await Order.exists({
        user: req.user._id,
        'orderItems.product': productId,
        status: 'Delivered'
    });

    const review = await Review.create({
        product: productId,
        user: req.user._id,
        rating,
        title,
        comment,
        isVerifiedPurchase: Boolean(purchased)
    });

    res.status(201).json({
        status: 'success',
        data: { review }
    });
});

exports.deleteReview = catchAsync(async (req, res, next) => {
    const review = await Review.findById(req.params.id);
    if (!review) return next(new AppError('Review not found', 404));

    if (review.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
        return next(new AppError('You can only delete your own review', 403));
    }

    await Review.findOneAndDelete({ _id: review._id });

    res.status(204).json({ status: 'success', data: null });
});
