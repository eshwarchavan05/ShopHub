import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiHeart, FiShoppingCart, FiEye, FiStar } from 'react-icons/fi';
import { useCart } from '../../context/CartContext.jsx';
import { useWishlist } from '../../context/WishlistContext.jsx';
import toast from 'react-hot-toast';
import Button from '../common/Button';
import Badge from '../common/Badge';
import ProductImage from './ProductImage';

const ProductCard = ({ product }) => {
    const [isHovered, setIsHovered] = useState(false);
    const { addToCart } = useCart();
    const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

    const {
        id,
        name,
        price,
        mrp,
        discount,
        images,
        rating,
        reviews,
        isNew,
        isFeatured,
        stock
    } = product;

    const inWishlist = isInWishlist(id);
    const discountedPrice = price;
    const discountPercentage = discount || Math.round(((mrp - price) / mrp) * 100);

    const handleAddToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart(product);
        toast.success('Added to cart!', {
            icon: '🛒',
            style: {
                borderRadius: '10px',
                background: '#333',
                color: '#fff',
            },
        });
    };

    const handleWishlistToggle = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (inWishlist) {
            removeFromWishlist(id);
            toast.success('Removed from wishlist');
        } else {
            addToWishlist(product);
            toast.success('Added to wishlist!');
        }
    };

    const handleQuickView = (e) => {
        e.preventDefault();
        e.stopPropagation();
        toast('Quick view coming soon!');
    };

    return (
        <div
            className="group relative bg-white rounded-2xl shadow-lg overflow-hidden 
                 transform hover:-translate-y-1 hover:shadow-2xl transition-all 
                 duration-300 cursor-pointer"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Image Container */}
            <Link to={`/product/${id}`} className="block relative pt-[100%] overflow-hidden bg-gray-100">
                {/* Product Image */}
                <ProductImage
                    product={product}
                    alt={name}
                    className={`absolute inset-0 w-full h-full p-4 
                     transition-transform duration-500 ${isHovered ? 'scale-110' : 'scale-100'}`}
                />

                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                    {isNew && (
                        <Badge variant="primary" className="animate-pulse">
                            New
                        </Badge>
                    )}
                    {discountPercentage > 0 && (
                        <Badge variant="warning">
                            {discountPercentage}% OFF
                        </Badge>
                    )}
                    {isFeatured && (
                        <Badge variant="success">
                            Featured
                        </Badge>
                    )}
                </div>

                {/* Stock Status */}
                {stock < 5 && stock > 0 && (
                    <div className="absolute top-3 right-3">
                        <Badge variant="danger">
                            Only {stock} left
                        </Badge>
                    </div>
                )}

                {/* Out of Stock Overlay */}
                {stock === 0 && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <Badge variant="danger" className="text-lg px-6 py-3">
                            Out of Stock
                        </Badge>
                    </div>
                )}

                {/* Hover Actions */}
                <div className={`absolute inset-x-0 bottom-0 flex justify-center gap-2 p-4 
                        bg-gradient-to-t from-black/50 to-transparent 
                        transform transition-transform duration-300 ${isHovered ? 'translate-y-0' : 'translate-y-full'
                    }`}>
                    <button
                        onClick={handleAddToCart}
                        disabled={stock === 0}
                        className="p-3 bg-white rounded-full shadow-lg hover:bg-primary-500 
                     hover:text-white transition-all duration-200 disabled:opacity-50 
                     disabled:cursor-not-allowed group"
                        title="Add to Cart"
                    >
                        <FiShoppingCart className="w-5 h-5" />
                    </button>
                    <button
                        onClick={handleWishlistToggle}
                        className={`p-3 rounded-full shadow-lg transition-all duration-200 
                       ${inWishlist
                                ? 'bg-red-500 text-white'
                                : 'bg-white hover:bg-red-500 hover:text-white'
                            }`}
                        title={inWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
                    >
                        <FiHeart className="w-5 h-5" />
                    </button>
                    <button
                        onClick={handleQuickView}
                        className="p-3 bg-white rounded-full shadow-lg hover:bg-primary-500 
                     hover:text-white transition-all duration-200"
                        title="Quick View"
                    >
                        <FiEye className="w-5 h-5" />
                    </button>
                </div>
            </Link>

            {/* Product Info */}
            <div className="p-4">
                <Link to={`/product/${id}`} className="block">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2 
                         hover:text-primary-600 transition-colors">
                        {name}
                    </h3>
                </Link>

                {/* Rating */}
                <div className="flex items-center mb-3">
                    <div className="flex items-center bg-green-600 text-white px-2 py-1 
                        rounded text-sm font-semibold">
                        {rating}
                        <FiStar className="w-3 h-3 ml-1 fill-current" />
                    </div>
                    <span className="text-sm text-gray-500 ml-2">
                        ({reviews} reviews)
                    </span>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-2xl font-bold text-gray-900">
                        ₹{discountedPrice.toLocaleString()}
                    </span>
                    {mrp > price && (
                        <>
                            <span className="text-sm text-gray-400 line-through">
                                ₹{mrp.toLocaleString()}
                            </span>
                            <span className="text-sm text-green-600 font-semibold">
                                {discountPercentage}% off
                            </span>
                        </>
                    )}
                </div>

                {/* Add to Cart Button */}
                <Button
                    onClick={handleAddToCart}
                    disabled={stock === 0}
                    variant="primary"
                    fullWidth
                    className="group"
                >
                    <FiShoppingCart className="inline mr-2 group-hover:scale-110 transition-transform" />
                    {stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                </Button>
            </div>
        </div>
    );
};

export default ProductCard;
