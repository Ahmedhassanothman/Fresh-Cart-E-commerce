import React, { useContext, useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { apiGet } from "../../utils/apiClient";
import { CartContext } from "../Context/CartContextProvider";
import { WishlistContext } from "../Context/WishListContextProvider";
import toast, { Toaster } from "react-hot-toast";
import { Helmet } from "react-helmet";
import Slider from "react-slick";
import ProductReviews from "./ProductReviews";
import { motion, AnimatePresence } from "framer-motion";

export default function ProductDetails() {
    const { id } = useParams();
    const { addUserCart, setNumCartItems } = useContext(CartContext);
    const { addUserWishlist, deleteUserWishlist, getUserWishlist } = useContext(WishlistContext);
    const [wishlistItems, setWishlistItems] = useState([]);
    const [activeImage, setActiveImage] = useState(0);

    // Fetch product details
    const { isLoading, data, isError } = useQuery({
        queryKey: ["productDetails", id],
        queryFn: () => apiGet(`/products/${id}`),
    });

    const product = data?.data;

    // Get wishlist state
    const wishlistQuery = getUserWishlist();
    useEffect(() => {
        if (wishlistQuery.data) {
            const ids = wishlistQuery.data.data.map((item) => item._id);
            setWishlistItems(ids);
        }
    }, [wishlistQuery.data]);

    const isInWishlist = wishlistItems.includes(id);

    function handleWishlistToggle() {
        if (isInWishlist) {
            deleteUserWishlist(id).then(() => {
                setWishlistItems(wishlistItems.filter((i) => i !== id));
            });
        } else {
            addUserWishlist(product).then(() => {
                setWishlistItems([...wishlistItems, id]);
            });
        }
    }

    function handleAddToCart() {
        addUserCart(product)
            .then((res) => {
                setNumCartItems(res.data.numOfCartItems);
                toast.success(res.data.message || "Product added to cart!");
            })
            .catch((err) => {
                toast.error(err.response?.data?.message || "Failed to add to cart");
            });
    }

    const sliderSettings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
        autoplay: true,
        autoplaySpeed: 3000,
        beforeChange: (current, next) => setActiveImage(next),
    };

    if (isLoading) {
        return (
            <div className="bg-white dark:bg-slate-900 flex justify-center items-center h-screen">
                <div className="relative w-16 h-16">
                    <div className="w-full h-full border-4 border-transparent border-t-main border-b-main rounded-full animate-spin"></div>
                    <div className="absolute top-0 left-0 w-full h-full border-4 border-transparent border-l-main border-r-main rounded-full animate-spin-reverse"></div>
                </div>
            </div>
        );
    }

    if (isError || !product) {
        return (
            <div className="min-h-screen flex flex-col justify-center items-center bg-gray-50 dark:bg-gray-900">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Product not found</h2>
                <Link to="/" className="text-main hover:underline">Go back home</Link>
            </div>
        );
    }

    return (
        <>
            <Helmet>
                <title>{product.title} | FreshCart</title>
            </Helmet>
            <Toaster />

            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-32 pb-12 transition-colors duration-300">
                <div className="container w-11/12 lg:w-10/12 mx-auto">

                    {/* Breadcrumbs */}
                    <nav className="flex mb-8 text-sm font-medium" aria-label="Breadcrumb">
                        <ol className="flex items-center space-x-2 text-gray-400">
                            <li><Link to="/" className="hover:text-main">Home</Link></li>
                            <li><i className="fa-solid fa-chevron-right text-[10px]"></i></li>
                            <li><Link to="/product" className="hover:text-main">Products</Link></li>
                            <li><i className="fa-solid fa-chevron-right text-[10px]"></i></li>
                            <li className="text-main dark:text-main/80 truncate max-w-[200px]">{product.title}</li>
                        </ol>
                    </nav>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

                        {/* Left Column: Images */}
                        <div className="lg:col-span-6 space-y-6">
                            <div className="bg-white dark:bg-gray-800 rounded-3xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden group">
                                {product.images?.length > 1 ? (
                                    <Slider {...sliderSettings} className="product-slider">
                                        {product.images.map((img, idx) => (
                                            <div key={idx} className="outline-none">
                                                <img
                                                    src={img}
                                                    alt={`${product.title}-${idx}`}
                                                    className="w-full aspect-square object-contain rounded-2xl"
                                                />
                                            </div>
                                        ))}
                                    </Slider>
                                ) : (
                                    <img src={product.imageCover} alt={product.title} className="w-full aspect-square object-contain rounded-2xl" />
                                )}
                            </div>

                            {/* Image Thumbnails */}
                            {product.images?.length > 1 && (
                                <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none">
                                    {product.images.map((img, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => setActiveImage(idx)}
                                            className={`relative flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${activeImage === idx ? 'border-main shadow-md scale-105' : 'border-transparent opacity-60 hover:opacity-100'}`}
                                        >
                                            <img src={img} alt="thumb" className="w-full h-full object-cover" />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Right Column: Info */}
                        <div className="lg:col-span-6 flex flex-col h-full">
                            <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-sm border border-gray-100 dark:border-gray-700 space-y-6">

                                <div>
                                    <span className="text-[10px] font-bold text-main uppercase tracking-[0.2em] bg-green-50 dark:bg-green-900/20 px-3 py-1.5 rounded-full border border-green-100 dark:border-green-800/30">
                                        {product.category?.name}
                                    </span>
                                    <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 dark:text-white mt-4 leading-tight">
                                        {product.title}
                                    </h1>
                                    <div className="flex items-center gap-6 mt-4">
                                        <div className="flex items-center gap-1.5 bg-yellow-400/10 px-3 py-1 rounded-full">
                                            <i className="fa-solid fa-star text-yellow-500"></i>
                                            <span className="font-bold text-yellow-600 dark:text-yellow-400">{product.ratingsAverage}</span>
                                            <span className="text-gray-400 text-sm font-medium ml-1">Rating</span>
                                        </div>
                                        <div className="flex items-center gap-1.5 bg-blue-500/10 px-3 py-1 rounded-full">
                                            <i className="fa-solid fa-check-circle text-blue-500"></i>
                                            <span className="font-bold text-blue-600 dark:text-blue-400">In Stock</span>
                                        </div>
                                    </div>
                                </div>

                                <p className="text-gray-500 dark:text-gray-400 text-lg leading-relaxed italic">
                                    "{product.description}"
                                </p>

                                <div className="flex items-center justify-between pt-6 border-t border-gray-100 dark:border-gray-700">
                                    <div className="flex flex-col">
                                        <span className="text-gray-400 text-sm font-medium">Current Price</span>
                                        <div className="flex items-baseline gap-2">
                                            <span className="text-4xl font-extrabold text-main">{product.price}</span>
                                            <span className="text-lg font-bold text-gray-400 dark:text-gray-500 uppercase">EGP</span>
                                        </div>
                                    </div>

                                    <button
                                        onClick={handleWishlistToggle}
                                        className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 border-2 ${isInWishlist ? 'bg-red-50 border-red-200 text-red-500' : 'bg-gray-50 dark:bg-gray-700/50 border-gray-100 dark:border-gray-600 text-gray-400 hover:text-red-500 hover:bg-red-50'}`}
                                    >
                                        <i className={`fa-solid fa-heart text-2xl ${isInWishlist ? 'animate-heart-beat' : ''}`}></i>
                                    </button>
                                </div>

                                <div className="pt-4">
                                    <button
                                        onClick={handleAddToCart}
                                        className="w-full bg-main hover:bg-green-600 text-white text-xl font-bold py-5 rounded-2xl transition-all shadow-xl shadow-main/20 flex items-center justify-center gap-4 active:scale-95 transform overflow-hidden relative group"
                                    >
                                        <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                                        <i className="fa-solid fa-cart-shopping"></i>
                                        Add To Shopping Cart
                                    </button>
                                </div>

                                <div className="grid grid-cols-3 gap-4 pt-6">
                                    <div className="flex flex-col items-center text-center p-3 rounded-2xl bg-gray-50 dark:bg-gray-700/30 border border-gray-100 dark:border-gray-700">
                                        <i className="fa-solid fa-truck-fast text-main mb-2"></i>
                                        <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase">Fast Delivery</span>
                                    </div>
                                    <div className="flex flex-col items-center text-center p-3 rounded-2xl bg-gray-50 dark:bg-gray-700/30 border border-gray-100 dark:border-gray-700">
                                        <i className="fa-solid fa-shield-halved text-main mb-2"></i>
                                        <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase">Secure Payment</span>
                                    </div>
                                    <div className="flex flex-col items-center text-center p-3 rounded-2xl bg-gray-50 dark:bg-gray-700/30 border border-gray-100 dark:border-gray-700">
                                        <i className="fa-solid fa-rotate-left text-main mb-2"></i>
                                        <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase">Easy Returns</span>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>

                    {/* Product Reviews */}
                    <ProductReviews productId={id} productName={product.title} />

                </div>
            </div>
        </>
    );
}
