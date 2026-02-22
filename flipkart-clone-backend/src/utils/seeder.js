const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('../models/Product');
const User = require('../models/User');

dotenv.config({ path: './.env' });

const db = process.env.DATABASE_LOCAL || 'mongodb://localhost:27017/flipkart-clone';

mongoose
    .connect(db, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    })
    .then(() => console.log('DB connection successful!'));

const products = [
    // Electronics - Mobiles
    {
        name: 'Apple iPhone 15 Pro Max (Black Titanium, 256 GB)',
        description: 'iPhone 15 Pro Max. Forged in titanium and featuring the groundbreaking A17 Pro chip, a customizable Action button, and the most powerful iPhone camera system ever.',
        shortDescription: 'Black Titanium, 256 GB',
        price: 156900,
        mrp: 159900,
        category: null, // Will be set dynamically
        subCategory: 'Mobiles',
        brand: 'Apple',
        images: [
            { url: 'https://rukminim2.flixcart.com/image/416/416/xif0q/mobile/h/d/9/-original-imagtc2qzgnn8038.jpeg?q=70', isPrimary: true },
            { url: 'https://rukminim2.flixcart.com/image/416/416/xif0q/mobile/a/c/k/-original-imagtc2qzgnn8038.jpeg?q=70' }
        ],
        stock: 50,
        ratingsAverage: 4.8,
        ratingsQuantity: 1250,
        isFeatured: true,
        isActive: true,
        specifications: [
            { key: 'In The Box', value: 'Handset, USB-C Charge Cable (1m), Documentation' },
            { key: 'Model Number', value: 'MU773HN/A' },
            { key: 'Color', value: 'Black Titanium' },
            { key: 'SIM Type', value: 'Dual Sim (Nano + eSIM)' }
        ]
    },
    {
        name: 'Samsung Galaxy S24 Ultra 5G (Titanium Grey, 512 GB)',
        description: 'Welcome to the era of mobile AI. With Galaxy S24 Ultra in your hands, you can unleash whole new levels of creativity, productivity and possibility.',
        shortDescription: 'Titanium Grey, 12 GB RAM, 512 GB ROM',
        price: 139999,
        mrp: 144999,
        category: null,
        subCategory: 'Mobiles',
        brand: 'Samsung',
        images: [
            { url: 'https://rukminim2.flixcart.com/image/416/416/xif0q/mobile/5/i/7/-original-imagxhd5gqgqj85y.jpeg?q=70', isPrimary: true },
            { url: 'https://rukminim2.flixcart.com/image/416/416/xif0q/mobile/g/r/s/-original-imagxhd5gqgqj85y.jpeg?q=70' }
        ],
        stock: 30,
        ratingsAverage: 4.7,
        ratingsQuantity: 850,
        isFeatured: true,
        isActive: true
    },
    {
        name: 'Google Pixel 8 Pro (Bay, 128 GB)',
        description: 'Meet Pixel 8 Pro. It has the most advanced Pixel cameras yet, and Google AI to help you do more, even faster.',
        shortDescription: 'Bay, 12 GB RAM',
        price: 99999,
        mrp: 106999,
        category: null,
        subCategory: 'Mobiles',
        brand: 'Google',
        images: [
            { url: 'https://rukminim2.flixcart.com/image/416/416/xif0q/mobile/w/i/1/-original-imagwh8z7fgrz4gy.jpeg?q=70', isPrimary: true }
        ],
        stock: 25,
        ratingsAverage: 4.6,
        ratingsQuantity: 420,
        isFeatured: true,
        isActive: true
    },
    // Electronics - Laptops
    {
        name: 'Apple MacBook Air M2 (Starlight, 256 GB)',
        description: 'The redesigned MacBook Air is more portable than ever and weighs just 1.24 kg. It’s the incredibly capable laptop that lets you work, play, or create just about anything — anywhere.',
        shortDescription: 'M2 Chip, 8GB RAM, 256GB SSD',
        price: 93990,
        mrp: 114900,
        category: null,
        subCategory: 'Laptops',
        brand: 'Apple',
        images: [
            { url: 'https://rukminim2.flixcart.com/image/416/416/xif0q/computer/2/v/v/-original-imagfdeqter4sj2j.jpeg?q=70', isPrimary: true }
        ],
        stock: 40,
        ratingsAverage: 4.9,
        ratingsQuantity: 3200,
        isFeatured: true,
        isActive: true
    },
    // Fashion - Men
    {
        name: 'Men Regular Fit Solid Casual Shirt',
        description: '100% Cotton, Bio-washed, Pre-shrunk shirt for men.',
        shortDescription: 'White, 100% Cotton',
        price: 499,
        mrp: 1999,
        category: null,
        subCategory: 'Men',
        brand: 'Roadster',
        images: [
            { url: 'https://rukminim2.flixcart.com/image/612/612/xif0q/shirt/4/z/i/38-men-regular-slim-fit-solid-button-down-collar-formal-shirt-original-imagf58vwagaf9k6.jpeg?q=70', isPrimary: true }
        ],
        stock: 150,
        ratingsAverage: 4.1,
        ratingsQuantity: 5600,
        isActive: true
    },
    // Home - Decor
    {
        name: 'Smart 43 inch Full HD LED Smart TV',
        description: 'Experience entertainment like never before with this Smart TV.',
        shortDescription: 'Full HD 1920 x 1080 Pixels',
        price: 19999,
        mrp: 34999,
        category: null,
        subCategory: 'TVs',
        brand: 'Samsung',
        images: [
            { url: 'https://rukminim2.flixcart.com/image/416/416/xif0q/television/j/2/j/-original-imagtq4hqaepxwhc.jpeg?q=70', isPrimary: true }
        ],
        stock: 50,
        ratingsAverage: 4.4,
        ratingsQuantity: 2100,
        isActive: true
    }
];

const seedData = async () => {
    try {
        // 1. Clear existing data
        await Product.deleteMany();
        console.log('Data destroyed...');

        // 2. Get or Create a default seller
        // In a real scenario, you'd lookup an existing admin/seller
        // For now we assume the first user in DB is a seller or create a dummy ID
        const user = await User.findOne();
        const sellerId = user ? user._id : '5c8a1d5b0190b214360dc031'; // fallback dummy objectId

        // 3. Populate products
        // We need to map categories if we were using real refs, 
        // but for now we might need to create dummy categories if your schema assumes refs.
        // However, Product.js schema says category: ObjectId ref 'Category'.
        // So we assume we need valid Category IDs.
        // Let's rely on frontend logic or create dummy categories if none exist?
        // Actually, let's just create standard categories first if we can.

        // Check if Category model exists? User only mentioned Product and User models.
        // If not, we might fail validation.
        // Let's assume for this seed simple strings if schema allowed, 
        // BUT schema says `type: mongoose.Schema.ObjectId`.
        // So we MUST create proper Category documents first if we want strict validation.
        // Or we can disable validation for this seed, but that's risky.

        // Let's check schema again... 
        // YES: category: { type: mongoose.Schema.ObjectId, ref: 'Category', required: true }

        // We need a Category model. Did we create it? 
        // Checking file list... NO 'Category.js' visible in recent file edits.
        // Wait, the user provided backend setup didn't explicitly show Category.js in the edit list,
        // but the Product model references it. 
        // I should create a simple Category model if it doesn't exist, or mock it.

        // Let's try to define a temporary Category schema here just to insert, 
        // OR create the file if missing.
        // Better yet, let's check if 'src/models/Category.js' exists.

        console.log('Seeding products...');

        // Hack: We will create a dummy Category model in memory to satisfying Mongoose?
        // No, we need to actually insert into the 'categories' collection so the IDs are valid 
        // if we use populate later.

        // Let's assume we need to create it.

        const categorySchema = new mongoose.Schema({
            name: String,
            slug: String,
            image: String
        });

        const Category = mongoose.models.Category || mongoose.model('Category', categorySchema);
        await Category.deleteMany();

        const createdCategories = await Category.insertMany([
            { name: 'Electronics', slug: 'electronics', image: 'url' },
            { name: 'Fashion', slug: 'fashion', image: 'url' },
            { name: 'Home', slug: 'home', image: 'url' }
        ]);

        const electronicsId = createdCategories[0]._id;
        const fashionId = createdCategories[1]._id;
        const homeId = createdCategories[2]._id;

        const formattedProducts = products.map(product => {
            let catId = electronicsId;
            if (product.subCategory === 'Men') catId = fashionId;
            if (product.brand === 'Samsung' && product.subCategory === 'TVs') catId = homeId; // rough logic

            return {
                ...product,
                seller: sellerId,
                category: catId
            };
        });

        await Product.create(formattedProducts);

        console.log('Data Imported!');
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedData();
