import React, { useState, useEffect } from "react";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import Footer from "../Footer/Footer";
import { Helmet } from "react-helmet";
import { useNavigate } from "react-router-dom";

export default function AllOrders() {
  const [userId, setUserId] = useState(null);
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [isLoadingUser, setIsLoadingUser] = useState(true);
  const [userError, setUserError] = useState(null);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const headerOptions = { headers: { token } };

  useEffect(() => {
    setIsLoadingUser(true);
    axios
      .get("https://ecommerce.routemisr.com/api/v1/users/getMe", headerOptions)
      .then((res) => {
        setUserId(res.data.data._id);
        setIsLoadingUser(false);
      })
      .catch((error) => {
        console.error("Error fetching user data:", error);
        setUserError(error.message || "Failed to fetch user data");
        setIsLoadingUser(false);
        if (error.response && error.response.status === 401) {
          localStorage.removeItem("token");
          navigate("/login");
        }
      });
  }, [navigate]);

  function getOrders() {
    return axios.get(
      `https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`,
      headerOptions
    );
  }

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["orders", userId],
    queryFn: getOrders,
    enabled: !!userId && !isLoadingUser,
    retry: 3,
    retryDelay: 1000,
    refetchOnWindowFocus: false,
  });

  const loadingSpinner = (
    <div className="bg-white dark:bg-slate-900 flex justify-center items-center h-screen transition-colors duration-300">
      <div className="relative w-16 h-16">
        <div className="w-full h-full border-4 border-transparent border-t-main border-b-main rounded-full animate-spin"></div>
        <div className="absolute top-0 left-0 w-full h-full border-4 border-transparent border-l-main border-r-main rounded-full animate-spin-reverse"></div>
      </div>
    </div>
  );

  if (isLoadingUser || isLoading) return loadingSpinner;

  if (userError || isError) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-gray-50 dark:bg-gray-900 px-4 text-center">
        <div className="text-red-500 text-6xl mb-4">
          <i className="fa-solid fa-circle-exclamation"></i>
        </div>
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Something went wrong</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md">
          {userError || error?.message || "Failed to load orders"}
        </p>
        <button
          onClick={() => window.location.reload()}
          className="px-6 py-3 bg-main hover:bg-green-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-main/30"
        >
          Try Again
        </button>
      </div>
    );
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const orders = data?.data || [];

  return (
    <>
      <Helmet>
        <title>My Orders | FreshCart</title>
      </Helmet>

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-32 pb-12 transition-colors duration-300">
        <div className="container w-11/12 lg:w-10/12 mx-auto">

          { }
          <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between border-b border-gray-200 dark:border-gray-700 pb-5">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 dark:text-white flex items-center gap-3">
                <i className="fa-solid fa-boxes-stacked text-main"></i> My Orders
              </h1>
              <p className="text-gray-500 dark:text-gray-400 mt-2">
                View and track your order history
              </p>
            </div>
            <div className="mt-4 md:mt-0">
              <span className="bg-main/10 text-main px-4 py-2 rounded-full font-bold text-sm">
                {orders.length} Orders Found
              </span>
            </div>
          </div>

          {!orders.length ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center py-20 bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 text-center"
            >
              <div className="w-24 h-24 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mb-6">
                <i className="fa-solid fa-box-open text-4xl text-gray-400 dark:text-gray-500"></i>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">No orders yet</h2>
              <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-md">
                Looks like you haven't placed any orders yet. Start shopping now!
              </p>
              <button
                onClick={() => navigate("/")}
                className="bg-main hover:bg-green-700 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-main/30 transition-all transform hover:-translate-y-1"
              >
                Start Shopping
              </button>
            </motion.div>
          ) : (
            <div className="space-y-6">
              {[...orders].reverse().map((order, index) => (
                <motion.div
                  key={order._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden"
                >
                  { }
                  <div className="p-6 flex flex-col lg:flex-row justify-between lg:items-center gap-6 border-b border-gray-100 dark:border-gray-700">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-3">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">Order #{order.id}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${order.isPaid ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                          {order.isPaid ? 'Paid' : 'Unpaid'}
                        </span>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${order.isDelivered ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}>
                          {order.isDelivered ? 'Delivered' : 'Processing'}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Placed on {formatDate(order.createdAt)}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 lg:gap-10">
                      <div>
                        <p className="text-xs text-gray-400 uppercase font-bold text-center lg:text-left mb-1">Total</p>
                        <p className="text-xl font-bold text-main">{order.totalOrderPrice} <span className="text-sm text-gray-500 font-medium">EGP</span></p>
                      </div>

                      <button
                        onClick={() => setExpandedOrder(expandedOrder === order._id ? null : order._id)}
                        className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-main hover:text-white transition-all flex items-center justify-center text-gray-500 dark:text-gray-300"
                        title={expandedOrder === order._id ? "Collapse" : "Expand"}
                      >
                        <i className={`fa-solid fa-chevron-down transition-transform duration-300 ${expandedOrder === order._id ? 'rotate-180' : ''}`}></i>
                      </button>
                    </div>
                  </div>

                  { }
                  <AnimatePresence>
                    {expandedOrder === order._id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="bg-gray-50 dark:bg-gray-700/20"
                      >
                        <div className="p-6">

                          { }
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 pb-6 border-b border-gray-200 dark:border-gray-600">
                            <div>
                              <h4 className="font-bold text-gray-800 dark:text-white mb-2">Shipping Details</h4>
                              <p className="text-sm text-gray-600 dark:text-gray-300"><span className="font-semibold">Address:</span> {order.shippingAddress?.details || "N/A"}</p>
                              <p className="text-sm text-gray-600 dark:text-gray-300"><span className="font-semibold">City:</span> {order.shippingAddress?.city || "N/A"}</p>
                              <p className="text-sm text-gray-600 dark:text-gray-300"><span className="font-semibold">Phone:</span> {order.shippingAddress?.phone || "N/A"}</p>
                            </div>
                            <div>
                              <h4 className="font-bold text-gray-800 dark:text-white mb-2">Payment Info</h4>
                              <p className="text-sm text-gray-600 dark:text-gray-300"><span className="font-semibold">Method:</span> {order.paymentMethodType}</p>
                            </div>
                          </div>

                          { }
                          <h4 className="font-bold text-gray-800 dark:text-white mb-4">Ordered Items</h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {order.cartItems?.map((item, idx) => (
                              <div key={idx} className="flex gap-4 p-3 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm">
                                <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 border border-gray-200 dark:border-gray-600">
                                  <img
                                    src={item.product?.imageCover}
                                    alt={item.product?.title}
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <div className="flex flex-col justify-center">
                                  <h5 className="text-sm font-bold text-gray-800 dark:text-white line-clamp-1" title={item.product?.title}>
                                    {item.product?.title?.split(" ").slice(0, 3).join(" ")}
                                  </h5>
                                  <p className="text-xs text-gray-500 dark:text-gray-400">Qty: {item.count}</p>
                                  <p className="text-sm font-bold text-green-600">{item.price} EGP</p>
                                </div>
                              </div>
                            ))}
                          </div>

                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
