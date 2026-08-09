const User = require('../models/User');
const Wishlist = require('../models/Wishlist');
const Product = require('../models/Product');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/AppError');

const filterObj = (obj, ...allowedFields) => {
    const newObj = {};
    Object.keys(obj).forEach(el => {
        if (allowedFields.includes(el)) newObj[el] = obj[el];
    });
    return newObj;
};

exports.getMe = (req, res, next) => {
    req.params.id = req.user.id;
    next();
};

exports.getUser = catchAsync(async (req, res, next) => {
    const user = await User.findById(req.params.id);

    if (!user) {
        return next(new AppError('No user found with that ID', 404));
    }

    res.status(200).json({
        status: 'success',
        data: { user }
    });
});

exports.updateMe = catchAsync(async (req, res, next) => {
    // 1) Create error if user POSTs password data
    if (req.body.password || req.body.passwordConfirm) {
        return next(new AppError('This route is not for password updates. Please use /updateMyPassword.', 400));
    }

    // 2) Filtered out unwanted field names that are not allowed to be updated
    const filteredBody = filterObj(req.body, 'name', 'email', 'phone', 'address');

    // 3) Update user document
    const updatedUser = await User.findByIdAndUpdate(req.user.id, filteredBody, {
        new: true,
        runValidators: true
    });

    res.status(200).json({
        status: 'success',
        data: {
            user: updatedUser
        }
    });
});

exports.getAllUsers = catchAsync(async (req, res, next) => {
    const users = await User.find();

    res.status(200).json({
        status: 'success',
        results: users.length,
        data: { users }
    });
});

// ── Wishlist ──

const sendWishlist = async (res, userId) => {
    const wishlist = await Wishlist.findOne({ user: userId })
        .populate('products', 'name price mrp discount images slug ratingsAverage');
    res.status(200).json({
        status: 'success',
        data: { products: wishlist ? wishlist.products : [] }
    });
};

exports.getWishlist = catchAsync(async (req, res, next) => {
    await sendWishlist(res, req.user._id);
});

exports.addToWishlist = catchAsync(async (req, res, next) => {
    const { productId } = req.params;
    if (!(await Product.exists({ _id: productId, isActive: true }))) {
        return next(new AppError('Product not found', 404));
    }

    await Wishlist.findOneAndUpdate(
        { user: req.user._id },
        { $addToSet: { products: productId } },
        { upsert: true }
    );
    await sendWishlist(res, req.user._id);
});

exports.removeFromWishlist = catchAsync(async (req, res, next) => {
    await Wishlist.updateOne(
        { user: req.user._id },
        { $pull: { products: req.params.productId } }
    );
    await sendWishlist(res, req.user._id);
});
