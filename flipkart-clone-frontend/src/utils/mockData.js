export const categories = [
    {
        id: 1,
        name: 'Electronics',
        slug: 'electronics',
        image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=300',
        count: 1250,
        subcategories: ['Mobiles', 'Laptops', 'Tablets', 'Headphones', 'Cameras', 'Accessories']
    },
    {
        id: 2,
        name: 'Fashion',
        slug: 'fashion',
        image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=300',
        count: 3500,
        subcategories: ['Men', 'Women', 'Kids', 'Footwear', 'Watches', 'Accessories']
    },
    {
        id: 3,
        name: 'Home & Furniture',
        slug: 'home',
        image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=300',
        count: 850,
        subcategories: ['Furniture', 'Decor', 'Kitchen', 'Bedding', 'Lighting', 'Storage']
    },
    {
        id: 4,
        name: 'Books',
        slug: 'books',
        image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300',
        count: 5000,
        subcategories: ['Fiction', 'Non-Fiction', 'Academic', 'Children', 'Comics', 'Magazines']
    },
    {
        id: 5,
        name: 'Beauty',
        slug: 'beauty',
        image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300',
        count: 1200,
        subcategories: ['Makeup', 'Skincare', 'Haircare', 'Fragrance', 'Tools', 'Personal Care']
    },
    {
        id: 6,
        name: 'Sports',
        slug: 'sports',
        image: 'https://images.unsplash.com/photo-1461896836934-bd45ba8c9e7a?w=300',
        count: 600,
        subcategories: ['Fitness', 'Cricket', 'Football', 'Cycling', 'Swimming', 'Accessories']
    }
];

export const products = [
    {
        id: 1,
        name: 'Sony WH-1000XM4 Wireless Noise Cancelling Headphones',
        slug: 'sony-wh-1000xm4-headphones',
        price: 24990,
        mrp: 29990,
        discount: 17,
        brand: 'Sony',
        category: 'Electronics',
        subcategory: 'Headphones',
        images: [
            'https://cdn.pixabay.com/photo/2018/09/07/23/58/headphone-3661771_1280.jpg',
            'https://cdn.pixabay.com/photo/2016/11/29/09/08/headphones-1868612_1280.jpg',
            'https://cdn.pixabay.com/photo/2014/07/12/19/11/headphones-391350_1280.jpg'
        ],
        rating: 4.5,
        reviews: 1250,
        stock: 45,
        isNew: false,
        isFeatured: true,
        description: 'Industry-leading noise cancellation with Dual Noise Sensor technology...',
        specifications: {
            'Brand': 'Sony',
            'Model': 'WH-1000XM4',
            'Color': 'Black',
            'Connectivity': 'Bluetooth 5.0',
            'Battery Life': '30 hours',
            'Weight': '254g'
        }
    },
    {
        id: 2,
        name: 'Apple iPhone 15 Pro Max (256GB) - Natural Titanium',
        slug: 'apple-iphone-15-pro-max',
        price: 149900,
        mrp: 159900,
        discount: 6,
        brand: 'Apple',
        category: 'Electronics',
        subcategory: 'Mobiles',
        images: [
            'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600',
            'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=600',
            'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600'
        ],
        rating: 4.8,
        reviews: 3500,
        stock: 15,
        isNew: true,
        isFeatured: true,
        description: 'iPhone 15 Pro Max. Forged in titanium and featuring the revolutionary A17 Pro chip...',
        specifications: {
            'Brand': 'Apple',
            'Model': 'iPhone 15 Pro Max',
            'Color': 'Natural Titanium',
            'Storage': '256GB',
            'Display': '6.7" Super Retina XDR',
            'Camera': '48MP + 12MP + 12MP'
        }
    },
    {
        id: 3,
        name: "Men's Regular Fit Casual Shirt",
        slug: 'mens-casual-shirt',
        price: 1299,
        mrp: 2499,
        discount: 48,
        brand: 'US Polo',
        category: 'Fashion',
        subcategory: 'Men',
        images: [
            'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600',
            'https://images.unsplash.com/photo-1598033129183-c4f50c736c10?w=600'
        ],
        rating: 4.2,
        reviews: 850,
        stock: 120,
        isNew: false,
        isFeatured: false,
        description: 'Premium quality cotton shirt for men. Regular fit with stylish design...',
        specifications: {
            'Brand': 'US Polo',
            'Material': '100% Cotton',
            'Color': 'Blue',
            'Size': 'S, M, L, XL, XXL',
            'Pattern': 'Solid',
            'Fit': 'Regular'
        }
    },
    {
        id: 4,
        name: 'Premium Wooden Study Table',
        slug: 'wooden-study-table',
        price: 8999,
        mrp: 14999,
        discount: 40,
        brand: 'Wakefit',
        category: 'Home & Furniture',
        subcategory: 'Furniture',
        images: [
            'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600',
            'https://images.unsplash.com/photo-1611269154421-4e27233ac5c7?w=600'
        ],
        rating: 4.3,
        reviews: 320,
        stock: 8,
        isNew: true,
        isFeatured: false,
        description: 'Solid wood study table with drawer. Perfect for home office or study...',
        specifications: {
            'Brand': 'Wakefit',
            'Material': 'Sheesham Wood',
            'Color': 'Honey Finish',
            'Dimensions': '120 x 60 x 75 cm',
            'Weight': '25 kg',
            'Assembly': 'Required'
        }
    }
];

export const testimonials = [
    {
        id: 1,
        name: 'Rahul Sharma',
        location: 'Mumbai',
        rating: 5,
        comment: 'Amazing shopping experience! The product quality is excellent and delivery was super fast.',
        avatar: '/images/avatars/user-1.jpg',
        date: '2024-01-15'
    },
    {
        id: 2,
        name: 'Priya Patel',
        location: 'Delhi',
        rating: 5,
        comment: 'Great customer service. They helped me choose the perfect product and even gave me a discount!',
        avatar: '/images/avatars/user-2.jpg',
        date: '2024-01-10'
    },
    {
        id: 3,
        name: 'Amit Kumar',
        location: 'Bangalore',
        rating: 4,
        comment: 'Wide variety of products and competitive prices. Will definitely shop again.',
        avatar: '/images/avatars/user-3.jpg',
        date: '2024-01-05'
    }
];

export const brands = [
    { id: 1, name: 'Sony', logo: '/images/brands/sony.png' },
    { id: 2, name: 'Apple', logo: '/images/brands/apple.png' },
    { id: 3, name: 'Samsung', logo: '/images/brands/samsung.png' },
    { id: 4, name: 'Nike', logo: '/images/brands/nike.png' },
    { id: 5, name: 'Adidas', logo: '/images/brands/adidas.png' },
    { id: 6, name: 'Puma', logo: '/images/brands/puma.png' },
    { id: 7, name: 'LG', logo: '/images/brands/lg.png' },
    { id: 8, name: 'Whirlpool', logo: '/images/brands/whirlpool.png' }
];

export const deals = [
    {
        id: 1,
        name: 'Sony Bravia 55" 4K TV',
        price: 54990,
        mrp: 89990,
        discount: 39,
        image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600',
        endsIn: '2026-03-01'
    },
    {
        id: 2,
        name: 'Dell Inspiron Laptop',
        price: 45990,
        mrp: 65990,
        discount: 30,
        image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600',
        endsIn: '2026-03-01'
    },
    {
        id: 3,
        name: 'Noise ColorFit Pro 4',
        price: 3999,
        mrp: 7999,
        discount: 50,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600',
        endsIn: '2026-03-01'
    }
];
