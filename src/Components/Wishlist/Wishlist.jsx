import React, { useContext } from "react";
import { WishlistContext } from "../Context/WishListContextProvider";
import { CartContext } from "../Context/CartContextProvider";
import toast, { Toaster } from "react-hot-toast";
import Footer from "../Footer/Footer";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

export default function Wishlist() {
  let { getUserWishlist, deleteUserWishlist } = useContext(WishlistContext);
  let { addUserCart, setNumCartItems } = useContext(CartContext);

  let { isLoading, data, isError, error } = getUserWishlist();

  let wishlistData = data?.data || [];

  const addCart = (item) => {
    addUserCart(item).then((req) => {
      setNumCartItems(req.data.numOfCartItems);
      toast.success(req.data.message);
    }).catch((err) => {
      toast.error(err.response?.data?.message || "Failed to add to cart");
    });
  };

  const removeFromWishlist = (product) => {
    const id = product._id || product.id;
    if (id) {
      deleteUserWishlist(id);
    } else {
      console.warn("Could not find ID for product:", product);
    }
  };

  const clearWishlist = async () => {
    if (wishlistData.length === 0) return;
    try {
      const promises = wishlistData.map(item => deleteUserWishlist(item._id));
      await Promise.all(promises);
    } catch (error) {
      console.error("Failed to clear wishlist", error);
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
      <div className="min-h-screen flex flex-col justify-center items-center bg-gray-50 dark:bg-gray-900">
        <h2 className="text-red-500 text-2xl font-bold mb-4">
          {error?.response?.data?.message || "Something went wrong"}
        </h2>
        <Link to="/" className="text-main hover:underline">Go back home</Link>
      </div>
    );
  }

  return (
    <>
      <Toaster />
      <Helmet>
        <title>My Wishlist | FreshCart</title>
      </Helmet>

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-32 pb-12 transition-colors duration-300">
        <div className="container w-11/12 lg:w-10/12 mx-auto">

          <div className="flex flex-col md:flex-row justify-between items-end mb-8 border-b border-gray-200 dark:border-gray-700 pb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 dark:text-white flex items-center gap-3">
                <i className="fa-solid fa-heart text-main"></i> My Wishlist
              </h1>
              <p className="text-gray-500 dark:text-gray-400 mt-2">
                {wishlistData.length} {wishlistData.length === 1 ? 'item' : 'items'} saved for later
              </p>
            </div>

            {wishlistData.length > 0 && (
              <button
                onClick={clearWishlist}
                className="mt-4 md:mt-0 px-4 py-2 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white border border-red-200 rounded-lg text-sm font-semibold transition-all duration-300 flex items-center gap-2"
              >
                <i className="fa-regular fa-trash-can"></i> Clear All
              </button>
            )}
          </div>

          <AnimatePresence mode="popLayout">
            {wishlistData.length > 0 ? (
              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {wishlistData.map((item) => (
                  <motion.div
                    key={item._id || item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                    whileHover={{ y: -5 }}
                    className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden group transition-all duration-300"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden">
                      <img
                        src={item.imageCover}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                        <button
                          onClick={() => addCart(item)}
                          className="w-12 h-12 rounded-full bg-white hover:bg-main hover:text-white text-gray-800 flex items-center justify-center transition-all duration-300 transform scale-0 group-hover:scale-100 delay-100"
                          title="Add to Cart"
                        >
                          <i className="fa-solid fa-cart-plus text-lg"></i>
                        </button>
                        <Link
                          to={`/productDetails/${item._id || item.id}`}
                          className="w-12 h-12 rounded-full bg-white hover:bg-main hover:text-white text-gray-800 flex items-center justify-center transition-all duration-300 transform scale-0 group-hover:scale-100 delay-75"
                          title="View Details"
                        >
                          <i className="fa-solid fa-eye text-lg"></i>
                        </Link>
                        <button
                          onClick={() => removeFromWishlist(item)}
                          className="w-12 h-12 rounded-full bg-white hover:bg-red-600 hover:text-white text-red-500 flex items-center justify-center transition-all duration-300 transform scale-0 group-hover:scale-100 delay-125"
                          title="Remove"
                        >
                          <i className="fa-solid fa-trash-can text-lg"></i>
                        </button>
                      </div>
                    </div>

                    <div className="p-4">
                      <Link to={`/productDetails/${item._id || item.id}`}>
                        <h3 className="font-bold text-gray-800 dark:text-white line-clamp-1 hover:text-main transition-colors mb-2">{item.title}</h3>
                      </Link>
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-bold text-main">{item.price} <span className="text-xs text-gray-500 font-normal">EGP</span></span>
                        <div className="flex items-center gap-1 text-yellow-400 text-sm">
                          <i className="fa-solid fa-star"></i>
                          <span className="text-gray-500 dark:text-gray-400 font-medium">{item.ratingsAverage}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => addCart(item)}
                        className="w-full mt-4 py-2.5 rounded-xl border border-main text-main font-semibold hover:bg-main hover:text-white transition-all duration-300 text-sm flex items-center justify-center gap-2"
                      >
                        <i className="fa-solid fa-cart-shopping"></i> Add to Cart
                      </button>
                    </div>

                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center py-20 bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 text-center"
              >
                <div className="w-24 h-24 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mb-6">
                  <i className="fa-regular fa-heart text-4xl text-gray-400 dark:text-gray-500"></i>
                </div>
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Your wishlist is empty</h2>
                <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-md">
                  Explore our products and find something you love to add to your wishlist!
                </p>
                <Link
                  to="/"
                  className="bg-main hover:bg-green-700 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-main/30 transition-all transform hover:-translate-y-1"
                >
                  Start Shopping
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <Footer />
    </>
  );
}
