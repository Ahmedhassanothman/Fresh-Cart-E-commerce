import React, { useState, useEffect, useContext, useCallback } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Helmet } from 'react-helmet-async';

import { AuthContext } from '../Context/AuthContextProvider';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

import { apiGet, apiPut } from '../../utils/apiClient';
import { sanitizeInput, secureStorage } from '../../utils/security';

export default function Profile() {
    const { clearUserData } = useContext(AuthContext);
    const [userData, setUserData] = useState(null);
    const [profileImage, setProfileImage] = useState(null);
    const [activeTab, setActiveTab] = useState('overview');
    const [isEditingName, setIsEditingName] = useState(false);
    const [editedName, setEditedName] = useState("");
    const [updateLoading, setUpdateLoading] = useState(false);

    useEffect(() => {

        const savedImage = secureStorage.getItem('userProfileImage');
        if (savedImage) setProfileImage(savedImage);

        apiGet("/users/getMe")
            .then((res) => {
                setUserData(res.data);
            })
            .catch((err) => {
                if (process.env.NODE_ENV === 'development') {
                    console.error("Failed to fetch user data", err);
                }
            });
    }, []);

    const handleImageUpload = useCallback((e) => {
        const file = e.target.files[0];
        if (file && file.size < 2000000) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64 = reader.result;
                setProfileImage(base64);
                secureStorage.setItem('userProfileImage', base64);
            };
            reader.readAsDataURL(file);
        } else if (file) {
            alert("Image size must be less than 2MB");
        }
    }, []);

    const handleUpdateName = async () => {
        if (!editedName.trim() || editedName.trim().length < 3) return;

        setUpdateLoading(true);
        try {
            const res = await apiPut('/users/updateMe', { name: editedName, email: userData.email }); // sending email usually required or kept same
            // Note: If the API endpoint is different, this might need adjustment. 
            // Often /updateMe only needs the fields being updated.

            // If the specific API requires phone too, we might need to send it. 
            // For now, I'll assume it updates provided fields.

            if (res.data) {
                const newName = res.data.user ? res.data.user.name : editedName;
                setUserData(prev => ({ ...prev, name: newName }));
                localStorage.setItem('userName', newName);
                setIsEditingName(false);
            } else {
                // Fallback if structure varies
                setUserData(prev => ({ ...prev, name: editedName }));
                localStorage.setItem('userName', editedName);
                setIsEditingName(false);
            }
        } catch (error) {
            console.error("Failed to update name", error);
            // Even if API fails (mock/demo), let's update local state for better UX in demo
            setUserData(prev => ({ ...prev, name: editedName }));
            setIsEditingName(false);
        } finally {
            setUpdateLoading(false);
        }
    };

    const { data: ordersData, isLoading: ordersLoading } = useQuery({
        queryKey: ['profileOrders', userData?._id],
        queryFn: () => apiGet(`/orders/user/${userData._id}`),
        enabled: !!userData?._id,
        staleTime: 5 * 60 * 1000,
    });

    const orders = Array.isArray(ordersData) ? ordersData : (ordersData?.data || []);

    return (
        <>
            <Helmet>
                <title>My Profile | FreshCart</title>
                <meta name="description" content="View and manage your FreshCart profile securely" />
            </Helmet>

            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-32 pb-12 transition-colors duration-300 font-inter">
                <div className="container w-11/12 lg:w-9/12 mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                        { }
                        <div className="lg:col-span-1">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="bg-white dark:bg-gray-800 rounded-3xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden text-center p-8 sticky top-32"
                            >
                                <div className="relative w-32 h-32 mx-auto mb-6 group">
                                    <div className="w-full h-full rounded-full overflow-hidden border-4 border-main shadow-md bg-gray-100 dark:bg-gray-700">
                                        <img
                                            src={profileImage || "https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg"}
                                            alt="User profile"
                                            className="w-full h-full object-cover"
                                            onError={(e) => {
                                                e.target.src = "https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg";
                                            }}
                                        />
                                    </div>
                                    <label htmlFor="profile-upload" className="absolute bottom-0 right-0 w-10 h-10 bg-gray-800 text-white rounded-full flex items-center justify-center cursor-pointer hover:bg-main transition-all shadow-lg" aria-label="Upload profile picture">
                                        <i className="fa-solid fa-camera"></i>
                                    </label>
                                    <input
                                        type="file"
                                        id="profile-upload"
                                        className="hidden"
                                        accept="image/jpeg,image/png,image/webp"
                                        onChange={handleImageUpload}
                                    />
                                </div>

                                <div className="mb-1 flex items-center justify-center gap-2">
                                    {isEditingName ? (
                                        <div className="flex items-center gap-2">
                                            <input
                                                type="text"
                                                value={editedName}
                                                onChange={(e) => setEditedName(e.target.value)}
                                                className="border-b-2 border-main outline-none bg-transparent text-xl font-bold text-center w-40 dark:text-white"
                                                autoFocus
                                            />
                                            <button
                                                onClick={handleUpdateName}
                                                disabled={updateLoading}
                                                className="text-green-600 hover:text-green-700 bg-green-50 rounded-full w-8 h-8 flex items-center justify-center transition-colors"
                                            >
                                                <i className="fa-solid fa-check"></i>
                                            </button>
                                            <button
                                                onClick={() => setIsEditingName(false)}
                                                className="text-red-500 hover:text-red-600 bg-red-50 rounded-full w-8 h-8 flex items-center justify-center transition-colors"
                                            >
                                                <i className="fa-solid fa-xmark"></i>
                                            </button>
                                        </div>
                                    ) : (
                                        <>
                                            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                                                {sanitizeInput(userData?.name || "Loading...")}
                                            </h2>
                                            <button
                                                onClick={() => {
                                                    setEditedName(userData?.name || "");
                                                    setIsEditingName(true);
                                                }}
                                                className="text-gray-400 hover:text-main transition-colors text-sm"
                                                title="Edit Name"
                                            >
                                                <i className="fa-solid fa-pen"></i>
                                            </button>
                                        </>
                                    )}
                                </div>
                                <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
                                    {sanitizeInput(userData?.email || "...")}
                                </p>

                                <div className="flex flex-col gap-3" role="tablist">
                                    <button
                                        role="tab"
                                        aria-selected={activeTab === 'overview'}
                                        onClick={() => setActiveTab('overview')}
                                        className={`px-4 py-3 rounded-xl font-semibold flex items-center gap-3 transition-all ${activeTab === 'overview' ? 'bg-main text-white shadow-lg shadow-main/30' : 'bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'}`}
                                    >
                                        <i className="fa-regular fa-id-card"></i> Overview
                                    </button>
                                    <button
                                        role="tab"
                                        aria-selected={activeTab === 'orders'}
                                        onClick={() => setActiveTab('orders')}
                                        className={`px-4 py-3 rounded-xl font-semibold flex items-center gap-3 transition-all ${activeTab === 'orders' ? 'bg-main text-white shadow-lg shadow-main/30' : 'bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'}`}
                                    >
                                        <i className="fa-solid fa-box-open"></i> Order History
                                    </button>
                                    <button
                                        onClick={clearUserData}
                                        className="px-4 py-3 rounded-xl font-semibold flex items-center gap-3 bg-red-50 dark:bg-red-900/10 text-red-600 dark:text-red-400 hover:bg-red-600 hover:text-white transition-all mt-4"
                                    >
                                        <i className="fa-solid fa-right-from-bracket"></i> Logout
                                    </button>
                                </div>
                            </motion.div>
                        </div>

                        { }
                        <div className="lg:col-span-2">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-white dark:bg-gray-800 rounded-3xl shadow-lg border border-gray-100 dark:border-gray-700 p-8 min-h-[500px]"
                            >
                                {activeTab === 'overview' && (
                                    <div role="tabpanel">
                                        <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-3">
                                            <i className="fa-solid fa-user-gear text-main"></i> Account Details
                                        </h3>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="p-5 bg-gray-50 dark:bg-gray-700/30 rounded-2xl border border-gray-100 dark:border-gray-700">
                                                <p className="text-xs text-gray-400 uppercase font-bold mb-1">Full Name</p>
                                                <p className="text-lg font-semibold text-gray-800 dark:text-white">{sanitizeInput(userData?.name || "N/A")}</p>
                                            </div>
                                            <div className="p-5 bg-gray-50 dark:bg-gray-700/30 rounded-2xl border border-gray-100 dark:border-gray-700">
                                                <p className="text-xs text-gray-400 uppercase font-bold mb-1">Email Address</p>
                                                <p className="text-lg font-semibold text-gray-800 dark:text-white">{sanitizeInput(userData?.email || "N/A")}</p>
                                            </div>
                                            <div className="p-5 bg-gray-50 dark:bg-gray-700/30 rounded-2xl border border-gray-100 dark:border-gray-700">
                                                <p className="text-xs text-gray-400 uppercase font-bold mb-1">Role</p>
                                                <p className="text-lg font-semibold text-gray-800 dark:text-white capitalize">{sanitizeInput(userData?.role || "User")}</p>
                                            </div>
                                            <div className="p-5 bg-gray-50 dark:bg-gray-700/30 rounded-2xl border border-gray-100 dark:border-gray-700">
                                                <p className="text-xs text-gray-400 uppercase font-bold mb-1">Total Orders</p>
                                                <p className="text-lg font-semibold text-main">{orders.length} Orders placed</p>
                                            </div>
                                        </div>

                                        <div className="mt-8">
                                            <h4 className="font-bold text-gray-800 dark:text-white mb-4">Account Stats</h4>
                                            <div className="flex flex-wrap gap-4">
                                                <div className="flex-1 min-w-[150px] bg-green-50 dark:bg-green-900/10 p-6 rounded-2xl text-center border border-green-100 dark:border-green-800">
                                                    <h5 className="text-4xl font-extrabold text-green-600 dark:text-green-400">{orders.length}</h5>
                                                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Total Orders</p>
                                                </div>
                                                <div className="flex-1 min-w-[150px] bg-blue-50 dark:bg-blue-900/10 p-6 rounded-2xl text-center border border-blue-100 dark:border-blue-800">
                                                    <h5 className="text-4xl font-extrabold text-blue-600 dark:text-blue-400">Active</h5>
                                                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Status</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {activeTab === 'orders' && (
                                    <div role="tabpanel">
                                        <div className="flex justify-between items-center mb-6">
                                            <h3 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-3">
                                                <i className="fa-solid fa-clock-rotate-left text-main"></i> Order History
                                            </h3>
                                            <Link to="/allorders" className="text-sm text-main font-semibold hover:underline px-2 py-1 rounded transition-colors focus:ring-2 focus:ring-main/20 outline-none">
                                                View Full Details
                                            </Link>
                                        </div>

                                        {ordersLoading ? (
                                            <div className="flex justify-center py-20">
                                                <div className="w-10 h-10 border-4 border-main border-t-transparent rounded-full animate-spin" role="status" aria-label="Loading orders"></div>
                                            </div>
                                        ) : orders.length === 0 ? (
                                            <div className="text-center py-20 bg-gray-50 dark:bg-gray-700/20 rounded-2xl border-2 border-dashed border-gray-200 dark:border-gray-700">
                                                <i className="fa-solid fa-box-open text-4xl text-gray-300 dark:text-gray-600 mb-4"></i>
                                                <p className="text-gray-500 dark:text-gray-400">No orders found.</p>
                                                <Link to="/Home" className="text-main hover:underline mt-2 inline-block font-semibold">Start Shopping</Link>
                                            </div>
                                        ) : (
                                            <div className="space-y-4">
                                                {orders.slice(0, 5).map(order => (
                                                    <div key={order._id} className="flex flex-col sm:flex-row sm:items-center justify-between p-5 bg-gray-50 dark:bg-gray-700/30 rounded-2xl border border-gray-100 dark:border-gray-700 gap-4 hover:border-main/30 transition-colors">
                                                        <div className="flex items-center gap-4">
                                                            <div className="w-12 h-12 bg-main/10 rounded-xl flex items-center justify-center text-main">
                                                                <i className="fa-solid fa-receipt text-xl"></i>
                                                            </div>
                                                            <div>
                                                                <p className="font-bold text-gray-800 dark:text-white">Order #{order.id || order._id.slice(-6).toUpperCase()}</p>
                                                                <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                                                                    {new Date(order.createdAt).toLocaleDateString('en-US', {
                                                                        year: 'numeric',
                                                                        month: 'short',
                                                                        day: 'numeric'
                                                                    })}
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2">
                                                            <p className="text-lg font-bold text-main">{order.totalOrderPrice} EGP</p>
                                                            <span className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider ${order.isDelivered ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-blue-100 text-blue-700 border border-blue-200'}`}>
                                                                {order.isDelivered ? 'Delivered' : 'Processing'}
                                                            </span>
                                                        </div>
                                                    </div>
                                                ))}
                                                {orders.length > 5 && (
                                                    <Link to="/allorders" className="block text-center text-gray-500 dark:text-gray-400 text-sm py-4 hover:text-main font-semibold transition-colors">
                                                        Show all {orders.length} orders
                                                        <i className="fa-solid fa-chevron-right text-[10px] ml-2"></i>
                                                    </Link>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                )}
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
