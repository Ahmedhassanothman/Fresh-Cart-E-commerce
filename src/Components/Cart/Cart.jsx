import React, { useContext } from 'react';
import { CartContext } from '../Context/CartContextProvider';
import toast, { Toaster } from 'react-hot-toast';
import { Link } from 'react-router-dom';

import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';

export default function Cart() {
  let { getUserCart, deleteUserCart, clearUserCart, updateUserCart } = useContext(CartContext);
  let { isLoading, data, isError, error } = getUserCart();
  let cartData = data?.data;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: "spring", stiffness: 120 }
    },
    exit: {
      opacity: 0,
      x: -100,
      transition: { duration: 0.3 }
    }
  };

  if (isLoading) {
    return (
      <div className="bg-white dark:bg-slate-900 flex justify-center items-center h-screen transition-colors duration-300">
        <div className="relative w-16 h-16">
          <div className="w-full h-full border-4 border-transparent border-t-main border-b-main rounded-full animate-spin"></div>
          <div className="absolute top-0 left-0 w-full h-full border-4 border-transparent border-l-main border-r-main rounded-full animate-spin-reverse"></div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <h2 className="text-red-500 font-bold text-2xl">{error.response?.data?.message || "Something went wrong"}</h2>
      </div>
    );
  }

  return (
    <>
      <Toaster />
      <Helmet>
        <title>Shopping Cart</title>
      </Helmet>

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300 pt-28 pb-10">
        <div className="container w-11/12 lg:w-10/12 mx-auto">

          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 flex items-center gap-3">
              <i className="fa-solid fa-bag-shopping text-main"></i>
              Shopping Cart
              <span className="text-sm font-medium bg-main/10 text-main px-3 py-1 rounded-full">
                {cartData?.products?.length || 0} Items
              </span>
            </h1>
          </div>

          { }
          {!cartData || cartData.products.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white dark:bg-gray-800 rounded-3xl p-10 shadow-lg flex flex-col justify-center items-center text-center max-w-2xl mx-auto"
            >
              <div className="w-32 h-32 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mb-6 text-gray-400 dark:text-gray-500">
                <i className="fa-solid fa-cart-arrow-down text-5xl"></i>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Your cart is empty</h2>
              <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-md">
                Looks like you haven't added anything to your cart yet. content to explore our products.
              </p>
              <Link
                to="/product"
                className="bg-main hover:bg-green-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg shadow-main/30 transition-all transform hover:-translate-y-1"
              >
                Start Shopping
              </Link>
            </motion.div>
          ) : (
            <div className="flex flex-col lg:flex-row gap-8">

              { }
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="w-full lg:w-2/3 space-y-4"
              >
                <div className="flex justify-end mb-2">
                  <button
                    onClick={() => clearUserCart()}
                    className="text-red-500 hover:text-red-700 text-sm font-semibold flex items-center gap-2 transition-colors"
                  >
                    <i className="fa-solid fa-trash-can"></i> Clear All
                  </button>
                </div>

                <AnimatePresence>
                  {cartData.products.map((item) => {
                    let { count, product, price } = item;
                    // Fallback for price if not directly on item, and ensure numbers
                    const currentPrice = price || product?.price || 0;
                    const totalPrice = (currentPrice * count).toFixed(2); // Format to 2 decimals
                    let { title, imageCover, _id, category } = product;

                    return (
                      <motion.div
                        key={_id}
                        variants={itemVariants}
                        layout
                        exit="exit"
                        className="bg-white dark:bg-gray-800 rounded-2xl p-4 sm:p-4 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow flex flex-col sm:flex-row gap-6 items-center group relative overflow-hidden"
                      >
                        {/* Image Container */}
                        <div className="w-full sm:w-32 sm:h-32 shrink-0 bg-gray-100 dark:bg-gray-700 rounded-xl overflow-hidden relative aspect-[4/5] sm:aspect-square">
                          <img
                            src={imageCover}
                            className="w-full h-full object-cover mix-blend-multiply dark:mix-blend-normal sm:mix-blend-normal"
                            alt={title}
                            loading="lazy"
                          />
                          {/* Mobile Overlay Gradient */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent sm:hidden opacity-60"></div>

                          {/* Mobile Price Overlay */}
                          <div className="absolute bottom-3 left-3 sm:hidden text-white font-bold text-xl drop-shadow-md z-10">
                            {currentPrice} <span className="text-xs font-normal opacity-80">EGP</span>
                          </div>
                        </div>

                        {/* Content */}
                        <div className="flex-grow w-full text-center sm:text-left flex flex-col gap-2 sm:gap-0 z-10">
                          <div className="flex justify-between items-start sm:block">
                            <div>
                              <h3 className="text-sm text-main font-semibold uppercase tracking-wider mb-1">{category?.name}</h3>
                              <Link to={`/productDetails/${_id}`} className="hover:text-main transition-colors block">
                                <h2 className="text-2xl sm:text-xl font-bold text-gray-800 dark:text-gray-100 line-clamp-1 sm:line-clamp-2">{title}</h2>
                              </Link>
                              <p className="text-gray-500 dark:text-gray-400 text-sm hidden sm:block mt-1">{currentPrice} EGP / unit</p>
                            </div>
                            {/* Mobile Close Button (Top Right) */}
                            <button
                              onClick={() => deleteUserCart(_id)}
                              className="sm:hidden text-gray-400 hover:text-red-500 p-2 bg-white/10 rounded-full backdrop-blur-sm transition-colors"
                            >
                              <i className="fa-solid fa-xmark text-lg"></i>
                            </button>
                          </div>

                          {/* Mobile Controls Row */}
                          <div className="flex sm:hidden items-center justify-between mt-4 bg-gray-50 dark:bg-gray-700/50 p-2 rounded-xl border border-gray-200 dark:border-gray-600">
                            <div className="flex items-center gap-4">
                              <button
                                className="w-8 h-8 rounded-full bg-white dark:bg-gray-600 shadow-sm flex items-center justify-center text-gray-600 dark:text-gray-200"
                                onClick={() => updateUserCart(_id, count - 1)}
                                disabled={count <= 1}
                              >
                                <i className="fa-solid fa-minus text-xs"></i>
                              </button>
                              <span className="font-bold text-lg">{count}</span>
                              <button
                                className="w-8 h-8 rounded-full bg-white dark:bg-gray-600 shadow-sm flex items-center justify-center text-gray-600 dark:text-gray-200"
                                onClick={() => updateUserCart(_id, count + 1)}
                              >
                                <i className="fa-solid fa-plus text-xs"></i>
                              </button>
                            </div>
                            <div className="text-lg font-bold text-main">{totalPrice} <span className="text-xs text-gray-400">EGP</span></div>
                          </div>
                        </div>

                        {/* Desktop Controls */}
                        <div className="hidden sm:flex flex-col items-center sm:items-end gap-4 min-w-[140px]">
                          <div className="flex items-center gap-3 bg-gray-50 dark:bg-gray-700/50 rounded-full px-2 py-1 border border-gray-200 dark:border-gray-600">
                            <button
                              className="w-8 h-8 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-600 hover:shadow-sm transition-all disabled:opacity-50"
                              onClick={() => updateUserCart(_id, count - 1)}
                              disabled={count <= 1}
                            >
                              <i className="fa-solid fa-minus text-xs"></i>
                            </button>
                            <span className="font-bold text-gray-800 dark:text-white w-4 text-center">{count}</span>
                            <button
                              className="w-8 h-8 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-600 hover:shadow-sm transition-all"
                              onClick={() => updateUserCart(_id, count + 1)}
                            >
                              <i className="fa-solid fa-plus text-xs"></i>
                            </button>
                          </div>

                          <div className="text-right">
                            <p className="text-lg font-bold text-main">{totalPrice} EGP</p>
                          </div>

                          <button
                            onClick={() => deleteUserCart(_id)}
                            className="text-gray-400 hover:text-red-500 transition-colors text-sm flex items-center gap-1 group"
                          >
                            <i className="fa-solid fa-xmark group-hover:rotate-90 transition-transform"></i> Remove
                          </button>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </motion.div>

              { }
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="w-full lg:w-1/3"
              >
                <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 sticky top-32">
                  <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6">Order Summary</h3>

                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between items-center text-gray-600 dark:text-gray-300">
                      <span>Subtotal</span>
                      <span className="font-semibold">{cartData?.totalCartPrice} EGP</span>
                    </div>
                    <div className="flex justify-between items-center text-gray-600 dark:text-gray-300">
                      <span>Shipping</span>
                      <span className="text-green-500 font-medium">Free</span>
                    </div>
                    <div className="h-px bg-gray-200 dark:bg-gray-700 my-4"></div>
                    <div className="flex justify-between items-center text-lg font-bold">
                      <span className="text-gray-900 dark:text-white">Total</span>
                      <span className="text-main">{cartData?.totalCartPrice} EGP</span>
                    </div>
                  </div>

                  <Link
                    to={"/shippingDetails/" + cartData._id}
                    className="w-full bg-main hover:bg-green-600 text-white py-4 rounded-xl font-bold shadow-lg shadow-main/30 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-1 active:scale-95 group"
                  >
                    Proceed to Checkout
                    <i className="fa-solid fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
                  </Link>

                  <div className="mt-6 flex justify-center gap-4 text-2xl text-gray-400">
                    <i className="fa-brands fa-cc-visa hover:text-[#1A1F71] transition-colors"></i>
                    <i className="fa-brands fa-cc-mastercard hover:text-[#EB001B] transition-colors"></i>
                    <i className="fa-brands fa-cc-paypal hover:text-[#003087] transition-colors"></i>
                  </div>
                </div>
              </motion.div>

            </div>
          )}
        </div>
      </div>

    </>
  );
}
