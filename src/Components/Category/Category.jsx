import React, { useState } from "react";
import useApi from "../Hooks/useApi";

import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

export default function Category() {
  let { data, isLoading } = useApi("categories");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const INITIAL_DISPLAY_COUNT = 12;

  function openModal(category) {
    setSelectedCategory(category);
  }

  function closeModal() {
    setSelectedCategory(null);
  }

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  // Additional static categories relevant to Fashion & Electronics
  const additionalCategories = [
    {
      _id: 'mens-fashion-cat',
      name: "Men's Fashion",
      image: 'https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?q=80&w=800&auto=format&fit=crop',
      slug: 'mens-fashion'
    },
    {
      _id: 'womens-fashion-cat',
      name: "Women's Fashion",
      image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop',
      slug: 'womens-fashion'
    },
    {
      _id: 'footwear-cat',
      name: 'Footwear',
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=800&auto=format&fit=crop',
      slug: 'footwear'
    },
    {
      _id: 'smart-watches-cat',
      name: 'Watches & Accessories',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop',
      slug: 'watches-accessories'
    },
    {
      _id: 'laptops-it-cat',
      name: 'Laptops & IT',
      image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=800&auto=format&fit=crop',
      slug: 'laptops-it'
    },
    {
      _id: 'gaming-cat',
      name: 'Gaming',
      image: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=800&auto=format&fit=crop',
      slug: 'gaming'
    }
  ];

  const apiCategories = data?.data?.data || [];
  // Filter out duplicates if API returns same names
  const uniqueAdditional = additionalCategories.filter(
    addCat => !apiCategories.some(apiCat => apiCat.name.toLowerCase() === addCat.name.toLowerCase())
  );

  const allCategories = [...apiCategories, ...uniqueAdditional];
  const displayedCategories = showAll ? allCategories : allCategories.slice(0, INITIAL_DISPLAY_COUNT);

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

  return (
    <>
      <Helmet>
        <title>Categories | FreshCart</title>
      </Helmet>

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300 pt-24 pb-12">
        <div className="container w-10/12 mx-auto">

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">
              Shop by Category
            </h1>
            <div className="h-1 w-24 bg-main mx-auto rounded-full mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
              Browse through our wide range of product categories and find exactly what you need.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6"
          >
            <AnimatePresence>
              {displayedCategories?.map((category) => (
                <motion.div
                  key={category._id}
                  variants={itemVariants}
                  layout
                  className="group relative bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm hover:shadow-xl border border-gray-100 dark:border-gray-700 cursor-pointer overflow-hidden transition-all duration-300 hover:-translate-y-2"
                  onClick={() => openModal(category)}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-main/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  <div className="aspect-square flex items-center justify-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl mb-3 overflow-hidden">
                    <img
                      src={category.image}
                      className="w-full h-full object-cover object-top rounded-lg filter group-hover:brightness-110 transition-all duration-500 transform group-hover:scale-110"
                      alt={category.name}
                      loading="lazy"
                    />
                  </div>

                  <h3 className="text-center font-bold text-gray-700 dark:text-gray-200 group-hover:text-main transition-colors duration-300">
                    {category.name}
                  </h3>

                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <i className="fa-solid fa-arrow-up-right-from-square text-main text-xs"></i>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {allCategories.length > INITIAL_DISPLAY_COUNT && (
            <div className="flex justify-center mt-12">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowAll(!showAll)}
                className="group flex items-center gap-2 bg-white dark:bg-gray-800 text-gray-800 dark:text-white px-8 py-3 rounded-full font-semibold shadow-md hover:shadow-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:border-main hover:text-main"
              >
                <span>{showAll ? "Show Less" : "Discover More Categories"}</span>
                <i className={`fa-solid fa-chevron-down transition-transform duration-300 ${showAll ? "rotate-180" : ""}`}></i>
              </motion.button>
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {selectedCategory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden"
            >
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/10 dark:bg-white/10 hover:bg-red-500 hover:text-white rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-md text-gray-600 dark:text-gray-300"
              >
                <i className="fa-solid fa-xmark"></i>
              </button>

              <div className="p-8 text-center">
                <div className="w-32 h-32 mx-auto bg-gray-50 dark:bg-gray-700/50 rounded-full flex items-center justify-center p-6 shadow-inner mb-6 overflow-hidden">
                  <img
                    src={selectedCategory.image}
                    alt={selectedCategory.name}
                    className="w-full h-full object-cover object-top rounded-full"
                  />
                </div>

                <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
                  {selectedCategory.name}
                </h2>
                <p className="text-gray-500 dark:text-gray-400 mb-8">
                  Explore products in {selectedCategory.name} category
                </p>

                <div className="flex gap-4 justify-center">
                  <button
                    onClick={closeModal}
                    className="px-6 py-2.5 rounded-xl bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                  >
                    Close
                  </button>
                  <Link
                    to="/product"
                    onClick={closeModal}
                    className="px-6 py-2.5 rounded-xl bg-main text-white font-medium hover:bg-green-600 shadow-lg shadow-main/30 transition-all transform hover:-translate-y-1"
                  >
                    View Products
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

