const mongoose = require('mongoose');
const slugify = require('slugify');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Product name is required'],
        trim: true,
        maxlength: [200, 'Product name cannot exceed 200 characters'],
        index: true
    },
    slug: String,
    description: {
        type: String,
        required: [true, 'Product description is required'],
        maxlength: [2000, 'Description cannot exceed 2000 characters']
    },
    shortDescription: {
        type: String,
        maxlength: [300, 'Short description cannot exceed 300 characters']
    },
    price: {
        type: Number,
        required: [true, 'Product price is required'],
        min: [0, 'Price cannot be negative']
    },
    mrp: {
        type: Number,
        required: [true, 'MRP is required'],
        min: [0, 'MRP cannot be negative']
    },
    discount: {
        type: Number,
        default: 0,
        min: [0, 'Discount cannot be negative'],
        max: [100, 'Discount cannot exceed 100%']
    },
    category: {
        type: mongoose.Schema.ObjectId,
        ref: 'Category',
        required: [true, 'Product must belong to a category']
    },
    subCategory: {
        type: String,
        required: [true, 'Sub-category is required']
    },
    brand: {
        type: String,
        required: [true, 'Brand is required'],
        index: true
    },
    seller: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: [true, 'Seller information is required']
    },
    images: [{
        url: {
            type: String,
            required: true
        },
        publicId: String,
        isPrimary: {
            type: Boolean,
            default: false
        },
        alt: String
    }],
    videos: [{
        url: String,
        publicId: String
    }],
    specifications: [{
        key: String,
        value: String,
        group: String
    }],
    variants: [{
        size: String,
        color: String,
        sku: String,
        price: Number,
        stock: Number,
        images: [String]
    }],
    features: [String],
    tags: [{
        type: String,
        index: true
    }],
    stock: {
        type: Number,
        required: [true, 'Stock quantity is required'],
        min: [0, 'Stock cannot be negative'],
        default: 0
    },
    sold: {
        type: Number,
        default: 0
    },
    ratingsAverage: {
        type: Number,
        default: 4.5,
        min: [1, 'Rating must be above 1.0'],
        max: [5, 'Rating must be below 5.0'],
        set: val => Math.round(val * 10) / 10
    },
    ratingsQuantity: {
        type: Number,
        default: 0
    },
    reviews: [{
        type: mongoose.Schema.ObjectId,
        ref: 'Review'
    }],
    isActive: {
        type: Boolean,
        default: true,
        index: true
    },
    isFeatured: {
        type: Boolean,
        default: false,
        index: true
    },
    isCodAvailable: {
        type: Boolean,
        default: true
    },
    isReturnable: {
        type: Boolean,
        default: true
    },
    returnPeriod: {
        type: Number,
        default: 10, // days
        min: 0
    },
    warranty: {
        type: String
    },
    gstRate: {
        type: Number,
        default: 18,
        min: 0,
        max: 28
    },
    metaTitle: String,
    metaDescription: String,
    metaKeywords: [String]
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Indexes
productSchema.index({ price: 1, ratingsAverage: -1 });
productSchema.index({ slug: 1 });
productSchema.index({ name: 'text', description: 'text', brand: 'text', tags: 'text' });
productSchema.index({ category: 1, isActive: 1 });
productSchema.index({ brand: 1, isActive: 1 });

// Middleware
productSchema.pre('save', function (next) {
    this.slug = slugify(this.name, { lower: true });
    next();
});

productSchema.pre('save', function (next) {
    if (this.mrp > 0 && this.price > 0) {
        this.discount = Math.round(((this.mrp - this.price) / this.mrp) * 100);
    }
    next();
});

productSchema.pre(/^find/, function (next) {
    this.populate({
        path: 'category',
        select: 'name slug'
    }).populate({
        path: 'seller',
        select: 'name'
    });
    next();
});

// Virtual populate
productSchema.virtual('totalReviews', {
    ref: 'Review',
    foreignField: 'product',
    localField: '_id',
    count: true
});

// Methods
productSchema.methods.updateStock = async function (quantity) {
    if (this.stock < quantity) {
        throw new Error('Insufficient stock');
    }
    this.stock -= quantity;
    this.sold += quantity;
    await this.save();
};

productSchema.methods.addReview = async function (rating) {
    const stats = await this.constructor.aggregate([
        {
            $match: { _id: this._id }
        },
        {
            $lookup: {
                from: 'reviews',
                localField: '_id',
                foreignField: 'product',
                as: 'productReviews'
            }
        },
        {
            $addFields: {
                avgRating: { $avg: '$productReviews.rating' },
                totalReviews: { $size: '$productReviews' }
            }
        }
    ]);

    if (stats.length > 0) {
        this.ratingsAverage = stats[0].avgRating;
        this.ratingsQuantity = stats[0].totalReviews;
        await this.save();
    }
};

const Product = mongoose.model('Product', productSchema);
module.exports = Product;
