import React, { useState } from "react";
import useApi from "../Hooks/useApi";
import Footer from "../Footer/Footer";
import { Helmet } from "react-helmet";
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

  const displayedBrands = showAll ? data?.data?.data : data?.data?.data?.slice(0, INITIAL_DISPLAY_COUNT);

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

          {}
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

          {}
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
                  {}
                  <div className="absolute inset-0 bg-gradient-to-t from-main/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  <div className="aspect-square flex items-center justify-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl mb-3 overflow-hidden">
                    <img
                      src={brand.image}
                      className="w-full h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-110"
                      alt={brand.name}
                      loading="lazy"
                    />
                  </div>

                  <h3 className="text-center font-bold text-gray-700 dark:text-gray-200 group-hover:text-main transition-colors duration-300">
                    {brand.name}
                  </h3>

                  {}
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <i className="fa-solid fa-arrow-up-right-from-square text-main text-xs"></i>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {}
          {data?.data?.data?.length > INITIAL_DISPLAY_COUNT && (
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

      {}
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
              {}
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

      <Footer />
    </>
  );
}
