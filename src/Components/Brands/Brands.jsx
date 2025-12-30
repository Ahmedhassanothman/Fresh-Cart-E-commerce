import React, { useState } from "react";
import useApi from "../Hooks/useApi";

import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";

export default function Brands() {
  let { data, isLoading } = useApi("brands");
  const [selectedBrand, setSelectedBrand] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const INITIAL_DISPLAY_COUNT = 12;

  function openModal(brand) {
    setSelectedBrand(brand);
  }

  function closeModal() {
    setSelectedBrand(null);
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

  // Additional static brands for clothing and electronics
  const additionalBrands = [
    {
      _id: 'nike-brand',
      name: 'Nike',
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Logo_NIKE.svg/800px-Logo_NIKE.svg.png',
      category: 'Fashion',
      url: 'https://www.nike.com'
    },
    {
      _id: 'adidas-brand',
      name: 'Adidas',
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Adidas_Logo.svg/800px-Adidas_Logo.svg.png',
      category: 'Fashion',
      url: 'https://www.adidas.com'
    },
    {
      _id: 'zara-brand',
      name: 'Zara',
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Zara_Logo.svg/800px-Zara_Logo.svg.png',
      category: 'Fashion',
      url: 'https://www.zara.com'
    },
    {
      _id: 'hm-brand',
      name: 'H&M',
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/H%26M-Logo.svg/800px-H%26M-Logo.svg.png',
      category: 'Fashion',
      url: 'https://www.hm.com'
    },
    {
      _id: 'puma-brand',
      name: 'Puma',
      image: 'https://upload.wikimedia.org/wikipedia/en/thumb/d/da/Puma_complete_logo.svg/800px-Puma_complete_logo.svg.png',
      category: 'Fashion',
      url: 'https://www.puma.com'
    },
    {
      _id: 'apple-brand',
      name: 'Apple',
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Apple_logo_black.svg/800px-Apple_logo_black.svg.png',
      category: 'Electronics',
      url: 'https://www.apple.com'
    },
    {
      _id: 'samsung-brand',
      name: 'Samsung',
      image: 'https://cdn.freebiesupply.com/logos/large/2x/samsung-logo-png-transparent.png',
      category: 'Electronics',
      url: 'https://www.samsung.com'
    },
    {
      _id: 'sony-brand',
      name: 'Sony',
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Sony_logo.svg/800px-Sony_logo.svg.png',
      category: 'Electronics',
      url: 'https://www.sony.com'
    },
    {
      _id: 'lg-brand',
      name: 'LG',
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/LG_symbol.svg/800px-LG_symbol.svg.png',
      category: 'Electronics',
      url: 'https://www.lg.com'
    },
    {
      _id: 'dell-brand',
      name: 'Dell',
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Dell_Logo.svg/800px-Dell_Logo.svg.png',
      category: 'Electronics',
      url: 'https://www.dell.com'
    }
  ];

  // Merge API data with additional brands
  const apiBrands = data?.data?.data || [];
  const allBrands = [...apiBrands, ...additionalBrands];
  const displayedBrands = showAll ? allBrands : allBrands.slice(0, INITIAL_DISPLAY_COUNT);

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
        <title>Brands | FreshCart</title>
      </Helmet>

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300 pt-24 pb-12">
        <div className="container w-10/12 mx-auto">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">
              Premium Brands
            </h1>
            <div className="h-1 w-24 bg-main mx-auto rounded-full mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
              Discover our collection of world-class brands known for quality and excellence.
            </p>
          </motion.div>

          {/* Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6"
          >
            <AnimatePresence>
              {displayedBrands?.map((brand) => (
                <motion.div
                  key={brand._id}
                  variants={itemVariants}
                  layout
                  className="group relative bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm hover:shadow-xl border border-gray-100 dark:border-gray-700 cursor-pointer overflow-hidden transition-all duration-300 hover:-translate-y-2"
                  onClick={() => openModal(brand)}
                >
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-main/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  <div className="aspect-square flex items-center justify-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl mb-3 overflow-hidden relative z-10">
                    {brand.url ? (
                      <a
                        href={brand.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        title={`Visit ${brand.name} Website`}
                        className="w-full h-full flex items-center justify-center"
                      >
                        <img
                          src={brand.image}
                          className="w-full h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-110"
                          alt={brand.name}
                          loading="lazy"
                        />
                      </a>
                    ) : (
                      <img
                        src={brand.image}
                        className="w-full h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-110"
                        alt={brand.name}
                        loading="lazy"
                      />
                    )}
                  </div>

                  <h3 className="text-center font-bold text-gray-700 dark:text-gray-200 group-hover:text-main transition-colors duration-300 relative z-10">
                    {brand.name}
                  </h3>

                  {/* Icon Indicator */}
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 text-main">
                    {brand.url ? (
                      <i className="fa-solid fa-arrow-up-right-from-square text-xs"></i>
                    ) : (
                      <i className="fa-solid fa-eye text-xs"></i>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Show More Button */}
          {allBrands.length > INITIAL_DISPLAY_COUNT && (
            <div className="flex justify-center mt-12">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowAll(!showAll)}
                className="group flex items-center gap-2 bg-white dark:bg-gray-800 text-gray-800 dark:text-white px-8 py-3 rounded-full font-semibold shadow-md hover:shadow-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:border-main hover:text-main"
              >
                <span>{showAll ? "Show Less" : "Discover More Brands"}</span>
                <i className={`fa-solid fa-chevron-down transition-transform duration-300 ${showAll ? "rotate-180" : ""}`}></i>
              </motion.button>
            </div>
          )}
        </div>
      </div>

      { }
      <AnimatePresence>
        {selectedBrand && (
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
              { }
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/10 dark:bg-white/10 hover:bg-red-500 hover:text-white rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-md text-gray-600 dark:text-gray-300"
              >
                <i className="fa-solid fa-xmark"></i>
              </button>

              <div className="p-8 text-center">
                <div className="w-32 h-32 mx-auto bg-gray-50 dark:bg-gray-700/50 rounded-full flex items-center justify-center p-6 shadow-inner mb-6">
                  <img
                    src={selectedBrand.image}
                    alt={selectedBrand.name}
                    className="w-full h-full object-contain"
                  />
                </div>

                <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
                  {selectedBrand.name}
                </h2>
                <p className="text-gray-500 dark:text-gray-400 mb-8">
                  Explore products from {selectedBrand.name}
                </p>

                <div className="flex gap-4 justify-center">
                  <button
                    onClick={closeModal}
                    className="px-6 py-2.5 rounded-xl bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                  >
                    Close
                  </button>
                  <button className="px-6 py-2.5 rounded-xl bg-main text-white font-medium hover:bg-green-600 shadow-lg shadow-main/30 transition-all transform hover:-translate-y-1">
                    View Products
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
