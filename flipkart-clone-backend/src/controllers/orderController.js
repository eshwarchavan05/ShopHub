const Order = require('../models/Order');
const Product = require('../models/Product');
const Cart = require('../models/Cart');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');

const FREE_SHIPPING_ABOVE = 500;
const SHIPPING_FEE = 40;

exports.createOrder = catchAsync(async (req, res, next) => {
    const { orderItems, shippingAddress, paymentMethod } = req.body;

    if (!Array.isArray(orderItems) || orderItems.length === 0) {
        return next(new AppError('No order items', 400));
    }

    // Prices come from the database, never from the client
    const items = [];
    for (const { product: productId, quantity } of orderItems) {
        const qty = Number(quantity);
        if (!Number.isInteger(qty) || qty < 1) {
            return next(new AppError('Each item needs a positive whole quantity', 400));
        }
        const product = await Product.findOne({ _id: productId, isActive: true });
        if (!product) return next(new AppError('One of the products is no longer available', 400));
        if (product.stock < qty) {
            return next(new AppError(`Only ${product.stock} of "${product.name}" left in stock`, 400));
        }
        items.push({
            product: product._id,
            name: product.name,
            quantity: qty,
            price: product.price,
            image: product.images?.[0]?.url
        });
    }

    const itemsPrice = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const shippingPrice = itemsPrice >= FREE_SHIPPING_ABOVE ? 0 : SHIPPING_FEE;
    const taxPrice = 0; // listed prices are GST-inclusive

    const order = new Order({
        user: req.user._id,
        orderItems: items,
        shippingAddress,
        paymentMethod,
        itemsPrice,
        taxPrice,
        shippingPrice,
        totalPrice: itemsPrice + taxPrice + shippingPrice
    });

    // Reserve stock with a conditional update so two buyers can't both take the last unit
    const reserved = [];
    for (const item of items) {
        const ok = await Product.updateOne(
            { _id: item.product, stock: { $gte: item.quantity } },
            { $inc: { stock: -item.quantity, sold: item.quantity } }
        );
        if (ok.modifiedCount === 0) {
            await Promise.all(reserved.map(r => Product.updateOne(
                { _id: r.product }, { $inc: { stock: r.quantity, sold: -r.quantity } })));
            return next(new AppError(`"${item.name}" just went out of stock`, 409));
        }
        reserved.push(item);
    }

    const createdOrder = await order.save();

    // remove ordered products from the cart
    await Cart.updateOne(
        { user: req.user._id },
        { $pull: { items: { product: { $in: items.map(i => i.product) } } } }
    );

    res.status(201).json({
        status: 'success',
        data: {
            order: createdOrder
        }
    });
});

exports.getOrderById = catchAsync(async (req, res, next) => {
    const order = await Order.findById(req.params.id).populate('user', 'name email');

    if (!order) {
        return next(new AppError('Order not found', 404));
    }

    // Ensure user can only see their own order (unless admin)
    if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
        return next(new AppError('Not authorized to view this order', 403));
    }

    res.status(200).json({
        status: 'success',
        data: { order }
    });
});

exports.getMyOrders = catchAsync(async (req, res, next) => {
    const orders = await Order.find({ user: req.user._id }).sort('-createdAt');

    res.status(200).json({
        status: 'success',
        results: orders.length,
        data: { orders }
    });
});

exports.updateOrderToPaid = catchAsync(async (req, res, next) => {
    const order = await Order.findById(req.params.id);

    if (!order) {
        return next(new AppError('Order not found', 404));
    }

    if (order.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
        return next(new AppError('Not authorized to update this order', 403));
    }
    if (order.isPaid) {
        return next(new AppError('Order is already paid', 400));
    }
    if (order.status === 'Cancelled') {
        return next(new AppError('Cannot pay for a cancelled order', 400));
    }

    order.isPaid = true;
    order.paidAt = Date.now();
    // Payment result from gateway would go here
    order.paymentResult = {
        id: req.body.id,
        status: req.body.status,
        update_time: req.body.update_time,
        email_address: req.body.email_address
    };

    const updatedOrder = await order.save();

    res.status(200).json({
        status: 'success',
        data: { order: updatedOrder }
    });
});

exports.cancelOrder = catchAsync(async (req, res, next) => {
    const order = await Order.findById(req.params.id);

    if (!order) {
        return next(new AppError('Order not found', 404));
    }
    if (order.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
        return next(new AppError('Not authorized to cancel this order', 403));
    }
    if (['Shipped', 'Delivered', 'Cancelled'].includes(order.status)) {
        return next(new AppError(`Order is already ${order.status.toLowerCase()}`, 400));
    }

    order.status = 'Cancelled';
    await order.save();

    // put the stock back
    await Promise.all(order.orderItems.map(item => Product.updateOne(
        { _id: item.product },
        { $inc: { stock: item.quantity, sold: -item.quantity } }
    )));

    res.status(200).json({
        status: 'success',
        data: { order }
    });
});
