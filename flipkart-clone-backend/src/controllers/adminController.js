const Order = require('../models/Order');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');

// allowed status moves; anything else is rejected
const NEXT_STATUS = {
    Processing: ['Shipped', 'Cancelled'],
    Shipped: ['Delivered'],
    Delivered: [],
    Cancelled: []
};

exports.getAllOrders = catchAsync(async (req, res, next) => {
    const filter = req.query.status ? { status: req.query.status } : {};
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(parseInt(req.query.limit, 10) || 20, 100);

    const [orders, total] = await Promise.all([
        Order.find(filter)
            .populate('user', 'name email')
            .sort('-createdAt')
            .skip((page - 1) * limit)
            .limit(limit),
        Order.countDocuments(filter)
    ]);

    res.status(200).json({
        status: 'success',
        results: orders.length,
        total,
        data: { orders }
    });
});

exports.updateOrderStatus = catchAsync(async (req, res, next) => {
    const { status } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) return next(new AppError('Order not found', 404));
    if (!NEXT_STATUS[order.status]?.includes(status)) {
        return next(new AppError(`Cannot move order from ${order.status} to ${status}`, 400));
    }

    order.status = status;
    if (status === 'Delivered') {
        order.isDelivered = true;
        order.deliveredAt = Date.now();
        // COD is collected on delivery
        if (order.paymentMethod === 'COD' && !order.isPaid) {
            order.isPaid = true;
            order.paidAt = Date.now();
        }
    }
    await order.save();

    res.status(200).json({
        status: 'success',
        data: { order }
    });
});

exports.getDashboardStats = catchAsync(async (req, res, next) => {
    const Product = require('../models/Product');
    const User = require('../models/User');
    const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

    const [revenue, byStatus, lowStock, newUsers] = await Promise.all([
        Order.aggregate([
            { $match: { isPaid: true, createdAt: { $gte: since } } },
            { $group: { _id: null, total: { $sum: '$totalPrice' }, orders: { $sum: 1 } } }
        ]),
        Order.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
        Product.find({ isActive: true, stock: { $lte: 5 } }).select('name stock').limit(20),
        User.countDocuments({ createdAt: { $gte: since } })
    ]);

    res.status(200).json({
        status: 'success',
        data: {
            last30Days: {
                revenue: revenue[0]?.total || 0,
                paidOrders: revenue[0]?.orders || 0,
                newUsers
            },
            ordersByStatus: Object.fromEntries(byStatus.map(s => [s._id, s.count])),
            lowStock
        }
    });
});
