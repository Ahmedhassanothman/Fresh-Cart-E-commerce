import axios from "axios";
import React, { useContext, useState, useEffect } from "react";
import MainSlider from "../MainSlider/MainSlider";
import CategorySlider from "../CategorySlider/CategorySlider";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { CartContext } from "../Context/CartContextProvider";
import toast, { Toaster } from "react-hot-toast";
import Footer from "../Footer/Footer";
import { WishlistContext } from "../Context/WishListContextProvider";
import { Helmet } from "react-helmet";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  let { addUserCart, setNumCartItems } = useContext(CartContext);
  let { addUserWishlist, getUserWishlist, deleteUserWishlist } = useContext(WishlistContext);
  let [searchQuery, setSearchQuery] = useState("");
  let [wishlistItems, setWishlistItems] = useState([]);

  // Get wishlist data to show active state
  const wishlistQuery = getUserWishlist();

  useEffect(() => {
    if (wishlistQuery.data) {
      const wishlistIds = wishlistQuery.data.data.map(item => item._id);
      setWishlistItems(wishlistIds);
    }
  }, [wishlistQuery.data]);

  function getAllProducts() {
    return axios.get("https://ecommerce.routemisr.com/api/v1/products?limit=100");
  }

  let { isLoading, data } = useQuery({
    queryKey: ["products"],
    queryFn: getAllProducts,
  });

  function addCart(product) {
    addUserCart(product)
      .then((req) => {
        setNumCartItems(req.data.numOfCartItems);
        toast.success(req.data.message);
      })
      .catch((err) => {
        toast.error(err.response?.data?.message || "Failed to add to cart");
      });
  }

  function handleWishlistToggle(product) {
    const id = product._id;
    if (wishlistItems.includes(id)) {
      deleteUserWishlist(id)
        .then(() => {
          setWishlistItems(wishlistItems.filter(item => item !== id));
        });
    } else {
      addUserWishlist(product)
        .then(() => {
          setWishlistItems([...wishlistItems, id]);
        });
    }
  }

  const filteredProducts = data?.data?.data?.filter((product) =>
    product.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <>
      <Toaster position="top-center" />
      <Helmet>
        <title>Home | FreshCart</title>
      </Helmet>

      <div className="bg-white dark:bg-gray-950 transition-colors duration-500 min-h-screen">
        {isLoading ? (
          <div className="flex justify-center items-center h-screen bg-white dark:bg-gray-950">
            <div className="relative w-20 h-20">
              <div className="w-full h-full border-4 border-gray-100 dark:border-gray-800 rounded-full"></div>
              <div className="absolute top-0 left-0 w-full h-full border-4 border-transparent border-t-main rounded-full animate-spin"></div>
            </div>
          </div>
        ) : (
          <div className="container w-11/12 lg:w-10/12 mx-auto pt-24 pb-12">
            <MainSlider />
            {/* Search Bar */}
            <div className="flex justify-center my-12 relative z-20">
              <div className="relative w-full max-w-2xl group">
                <div className="absolute inset-y-0 left-0 flex items-center pl-5 pointer-events-none">
                  <i className="fa-solid fa-magnifying-glass text-gray-400 text-lg group-focus-within:text-main transition-colors duration-300"></i>
                </div>
                <input
                  type="text"
                  placeholder="What are you looking for today?"
                  className="w-full py-4 pl-14 pr-6 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-full text-gray-800 dark:text-white placeholder-gray-400 focus:outline-none focus:border-main focus:ring-4 focus:ring-main/10 shadow-sm hover:shadow-md transition-all duration-300 text-base"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                  {searchQuery && (
                    <button onClick={() => setSearchQuery('')} className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                      <i className="fa-solid fa-xmark"></i>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Featured Products Header */}
            <div className="flex justify-between items-end mb-8 border-l-4 border-main pl-4">
              <div>
                <h2 className="text-3xl font-bold text-gray-800 dark:text-white uppercase tracking-tight">Featured Products</h2>
                <p className="text-gray-500 dark:text-gray-400 mt-1">Hand-picked for you</p>
              </div>
            </div>

            {/* Product Grid */}
            <motion.div
              layout
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6"
            >
              {filteredProducts?.length > 0 ? (
                <>
                  {(searchQuery ? filteredProducts : (() => {
                    const targets = ["Electronics", "Women's Fashion", "Men's Fashion"];
                    const picked = [];
                    const usedIds = new Set();

                    // 1. Pick One from each target category
                    targets.forEach(cat => {
                      const item = filteredProducts.find(p => p.category.name === cat && !usedIds.has(p._id));
                      if (item) {
                        picked.push(item);
                        usedIds.add(item._id);
                      }
                    });

                    // 2. Fill up to 4 with other unique items
                    for (const p of filteredProducts) {
                      if (picked.length >= 4) break;
                      if (!usedIds.has(p._id)) {
                        picked.push(p);
                        usedIds.add(p._id);
                      }
                    }

                    return picked;
                  })()).map((product) => {
                    let { _id, title, imageCover, price, ratingsAverage, category } = product;
                    const isInWishlist = wishlistItems.includes(_id);

                    return (
                      <motion.div
                        key={_id}
                        variants={itemVariants}
                        className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden group transition-all duration-300 flex flex-col"
                      >
                        <div className="relative aspect-[4/5] overflow-hidden">
                          <img
                            src={imageCover}
                            alt={title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                          {/* Overlay Actions */}
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                            <button
                              onClick={() => addCart(product)}
                              className="w-12 h-12 rounded-full bg-white hover:bg-main hover:text-white text-gray-800 flex items-center justify-center transition-all duration-300 transform scale-0 group-hover:scale-100 delay-100 shadow-lg"
                              title="Add to Cart"
                            >
                              <i className="fa-solid fa-cart-plus text-lg"></i>
                            </button>
                            <Link
                              to={`/productDetails/${_id}`}
                              className="w-12 h-12 rounded-full bg-white hover:bg-main hover:text-white text-gray-800 flex items-center justify-center transition-all duration-300 transform scale-0 group-hover:scale-100 delay-75 shadow-lg"
                              title="View Details"
                            >
                              <i className="fa-solid fa-eye text-lg"></i>
                            </Link>
                          </div>
                        </div>

                        <div className="p-4 flex flex-col flex-grow">
                          <div className="mb-2">
                            <span className="text-[10px] font-bold text-main uppercase tracking-wider bg-green-50 dark:bg-green-900/20 px-2.5 py-1 rounded-full border border-green-100 dark:border-green-800/30">
                              {category?.name}
                            </span>
                          </div>

                          <Link to={`/productDetails/${_id}`}>
                            <h3 className="font-bold text-gray-800 dark:text-white line-clamp-1 hover:text-main transition-colors mb-2 text-lg">{title}</h3>
                          </Link>

                          <div className="flex justify-between items-center mb-4">
                            <span className="text-xl font-extrabold text-gray-900 dark:text-white">{price} <span className="text-sm font-medium text-gray-400 dark:text-gray-500">EGP</span></span>
                            <div className="flex items-center gap-1 text-yellow-400 text-sm">
                              <i className="fa-solid fa-star"></i>
                              <span className="text-gray-500 dark:text-gray-400 font-medium">{ratingsAverage}</span>
                            </div>
                          </div>

                          {/* Footer Button - Wishlist */}
                          <button
                            onClick={() => handleWishlistToggle(product)}
                            className={`w-full mt-auto py-2.5 rounded-xl border font-semibold transition-all duration-300 text-sm flex items-center justify-center gap-2 ${isInWishlist
                              ? 'bg-red-50 border-red-200 text-red-500 hover:bg-red-100' // Distinct style for active
                              : 'border-gray-200 text-gray-500 hover:border-red-500 hover:text-red-500 hover:bg-red-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-red-900/20'
                              }`}
                          >
                            <i className={`fa-solid fa-heart ${isInWishlist ? 'animate-heart-beat' : ''}`}></i>
                            {isInWishlist ? 'Saved' : 'Add to Wishlist'}
                          </button>
                        </div>

                      </motion.div>
                    );
                  })}

                  {/* View All Card - Only show when NOT searching */}
                  {!searchQuery && (
                    <motion.div variants={itemVariants} whileHover={{ y: -5 }} className="h-full">
                      <Link
                        to="/product"
                        className="h-full min-h-[400px] flex flex-col items-center justify-center text-center p-6 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-2xl hover:border-main/50 transition-all group relative overflow-hidden"
                      >
                        {/* Background Decorative Circles */}
                        <div className="absolute top-0 right-0 w-40 h-40 bg-main/5 rounded-full -mr-20 -mt-20 transition-all group-hover:scale-150 group-hover:bg-main/10 duration-500"></div>
                        <div className="absolute bottom-0 left-0 w-32 h-32 bg-main/5 rounded-full -ml-16 -mb-16 transition-all group-hover:scale-150 group-hover:bg-main/10 duration-500"></div>

                        <div className="w-24 h-24 rounded-full bg-green-50 dark:bg-green-900/20 text-main flex items-center justify-center text-4xl mb-6 shadow-inner group-hover:scale-110 group-hover:bg-main group-hover:text-white group-hover:shadow-lg transition-all duration-300 relative z-10">
                          <i className="fa-solid fa-arrow-right-long transform group-hover:translate-x-1 transition-transform"></i>
                        </div>

                        <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-3 group-hover:text-main transition-colors relative z-10">
                          View All Products
                        </h3>

                        <p className="text-gray-500 dark:text-gray-400 text-sm max-w-[200px] leading-relaxed relative z-10 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors">
                          Browse our full catalog and find exactly what you need.
                        </p>
                      </Link>
                    </motion.div>
                  )}
                </>
              ) : (
                <div className="col-span-full py-20 text-center">
                  <div className="text-gray-300 dark:text-gray-700 text-8xl mb-4">
                    <i className="fa-solid fa-search"></i>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-500 dark:text-gray-400">No products found for "{searchQuery}"</h3>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}