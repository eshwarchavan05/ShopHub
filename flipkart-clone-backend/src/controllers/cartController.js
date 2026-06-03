const Cart = require('../models/Cart');
const Product = require('../models/Product');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');

exports.getCart = catchAsync(async (req, res, next) => {
    let cart = await Cart.findOne({ user: req.user.id }).populate({
        path: 'items.product',
        select: 'name price images slug stock' // Select necessary fields
    });

    if (!cart) {
        // Return empty cart structure if not found (or create one)
        return res.status(200).json({
            status: 'success',
            data: {
                cart: { items: [], totalQuantity: 0, totalPrice: 0 }
            }
        });
    }

    res.status(200).json({
        status: 'success',
        data: {
            cart
        }
    });
});

exports.addToCart = catchAsync(async (req, res, next) => {
    const { productId } = req.body;
    // body values can arrive as strings ("2"), which made += concatenate
    const quantity = req.body.quantity === undefined ? 1 : Number(req.body.quantity);

    if (!Number.isInteger(quantity) || quantity < 1) {
        return next(new AppError('Quantity must be a positive whole number', 400));
    }

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
        return next(new AppError('Product not found', 404));
    }

    // Check stock
    if (product.stock < quantity) {
        return next(new AppError('Insufficient stock', 400));
    }

    let cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
        cart = await Cart.create({
            user: req.user.id,
            items: [{ product: productId, quantity }]
        });
    } else {
        // Check if product already in cart
        const existingItemIndex = cart.items.findIndex(item => item.product.toString() === productId);

        if (existingItemIndex > -1) {
            const newQty = cart.items[existingItemIndex].quantity + quantity;
            if (newQty > product.stock) {
                return next(new AppError(`Only ${product.stock} left in stock`, 400));
            }
            cart.items[existingItemIndex].quantity = newQty;
        } else {
            cart.items.push({ product: productId, quantity });
        }
        await cart.save();
    }

    // Populate for response
    const populatedCart = await Cart.findById(cart._id).populate({
        path: 'items.product',
        select: 'name price images slug stock'
    });

    res.status(200).json({
        status: 'success',
        data: {
            cart: populatedCart
        }
    });
});

exports.removeFromCart = catchAsync(async (req, res, next) => {
    const { productId } = req.params;

    let cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
        return next(new AppError('No cart found', 404));
    }

    cart.items = cart.items.filter(item => item.product.toString() !== productId);
    await cart.save();

    const populatedCart = await Cart.findById(cart._id).populate({
        path: 'items.product',
        select: 'name price images slug stock'
    });

    res.status(200).json({
        status: 'success',
        data: {
            cart: populatedCart
        }
    });
});

exports.updateCartItem = catchAsync(async (req, res, next) => {
    const { productId } = req.body;
    const quantity = Number(req.body.quantity);

    if (!Number.isInteger(quantity) || quantity < 0) {
        return next(new AppError('Quantity must be 0 or a positive whole number', 400));
    }

    let cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
        return next(new AppError('No cart found', 404));
    }

    const itemIndex = cart.items.findIndex(item => item.product.toString() === productId);

    if (itemIndex > -1) {
        if (quantity > 0) {
            const product = await Product.findById(productId).select('stock');
            if (!product || product.stock < quantity) {
                return next(new AppError(`Only ${product ? product.stock : 0} left in stock`, 400));
            }
            cart.items[itemIndex].quantity = quantity;
        } else {
            cart.items.splice(itemIndex, 1);
        }
        await cart.save();
    } else {
        return next(new AppError('Product not in cart', 404));
    }

    const populatedCart = await Cart.findById(cart._id).populate({
        path: 'items.product',
        select: 'name price images slug stock'
    });

    res.status(200).json({
        status: 'success',
        data: {
            cart: populatedCart
        }
    });
});

exports.clearCart = catchAsync(async (req, res, next) => {
    await Cart.findOneAndDelete({ user: req.user.id });

    res.status(204).json({
        status: 'success',
        data: null
    });
});
