import axios from "axios";
import React, { useContext, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { CartContext } from "../Context/CartContextProvider";
import toast, { Toaster } from "react-hot-toast";
import Footer from "../Footer/Footer";
import { WishlistContext } from "../Context/WishListContextProvider";
import { Helmet } from "react-helmet";

export default function Product() {
  let { addUserCart, setNumCartItems } = useContext(CartContext);
  let [searchQuery, setSearchQuery] = useState("");
  let { addUserWishlist, getUserWishlist, deleteUserWishlist } = useContext(WishlistContext);
  let [wishlistItems, setWishlistItems] = useState([]);

  // Get wishlist data to show active state
  const wishlistQuery = getUserWishlist();

  useEffect(() => {
    if (wishlistQuery.data) {
      const wishlistIds = wishlistQuery.data.data.map(item => item._id);
      setWishlistItems(wishlistIds);
    }
  }, [wishlistQuery.data]);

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

  function getAllProducts() {
    return axios.get(
      "https://ecommerce.routemisr.com/api/v1/products?limit=100"
    );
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

  // Filter products based on search query
  const filteredProducts = data?.data?.data?.filter((product) =>
    product.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <Helmet>
        <title>Product</title>
      </Helmet>
      <Toaster />
      {isLoading ? (
        <div className="bg-slate-900 flex justify-center items-center h-screen">
          <div className="relative w-16 h-16">
            <div className="w-full h-full border-4 border-transparent border-t-main border-b-main rounded-full animate-spin"></div>
            <div className="absolute top-0 left-0 w-full h-full border-4 border-transparent border-l-main border-r-main rounded-full animate-spin-reverse"></div>
          </div>
        </div>
      ) : (
        <div className="container w-10/12 mx-auto my-5 mt-28">

          {/* Search Bar */}
          <div className="flex justify-center w-full md:w-9/12 mx-auto mb-10 relative z-20">
            <div className="relative w-full group">
              <div className="absolute inset-y-0 left-0 flex items-center pl-5 pointer-events-none">
                <i className="fa-solid fa-magnifying-glass text-gray-400 text-lg group-focus-within:text-main transition-colors duration-300"></i>
              </div>
              <input
                type="text"
                placeholder="Search for products..."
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

          {/* Product Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {filteredProducts?.length > 0 ? (
              filteredProducts.map((product) => {
                let { _id, title, imageCover, price, ratingsAverage, category } = product;
                let { name } = category;
                const isInWishlist = wishlistItems.includes(_id);

                return (
                  <div key={_id} className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden group transition-all duration-300 flex flex-col">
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
                          {name}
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
                          ? 'bg-red-50 border-red-200 text-red-500 hover:bg-red-100'
                          : 'border-gray-200 text-gray-500 hover:border-red-500 hover:text-red-500 hover:bg-red-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-red-900/20'
                          }`}
                      >
                        <i className={`fa-solid fa-heart ${isInWishlist ? 'animate-heart-beat' : ''}`}></i>
                        {isInWishlist ? 'Saved' : 'Add to Wishlist'}
                      </button>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="col-span-full py-10 flex flex-col items-center justify-center text-gray-500 dark:text-gray-400">
                <i className="fa-regular fa-folder-open text-4xl mb-3 opacity-50"></i>
                <p className="text-lg font-medium">No products found</p>
              </div>
            )}
          </div>
        </div>
      )}
      <Footer />
    </>
  );
}
