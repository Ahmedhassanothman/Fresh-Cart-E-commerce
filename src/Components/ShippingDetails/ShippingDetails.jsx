import React, { useState, useCallback, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';


import { sanitizeInput, checkRateLimit } from "../../utils/security";
import { apiPost } from "../../utils/apiClient";
import { CartContext } from '../Context/CartContextProvider';
import toast from 'react-hot-toast';

const RATE_LIMIT_KEY = 'checkout';

export default function ShippingDetails() {
    const navigate = useNavigate();
    const { id } = useParams();
    const { clearUserCart } = useContext(CartContext);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const validationForm = Yup.object({
        city: Yup.string()
            .min(2, 'City must be at least 2 characters')
            .max(50, 'City is too long')
            .required('City is required'),
        details: Yup.string()
            .min(5, 'Details must be at least 5 characters')
            .max(200, 'Address details are too long')
            .required('Details are required'),
        phone: Yup.string()
            .matches(/^01[0-9]{9}$/, 'Phone number must be a valid Egyptian number (01XXXXXXXXX)')
            .required('Phone number is required'),
    });

    const checkOutSession = useCallback(async (values) => {

        if (!checkRateLimit(RATE_LIMIT_KEY, 5, 60000)) {
            setError("Too many attempts. Please wait a minute.");
            return;
        }

        setIsLoading(true);
        setError(null);

        // Handle Local Cart Simulation
        if (id === 'local_cart') {
            setTimeout(async () => {
                await clearUserCart();
                toast.success('Order placed successfully! (Local Cart Mode)');
                setIsLoading(false);
                navigate('/allorders');
            }, 1500);
            return;
        }

        try {

            const sanitizedAddress = {
                city: sanitizeInput(values.city),
                details: sanitizeInput(values.details),
                phone: sanitizeInput(values.phone),
            };

            const currentUrl = window.location.origin;
            const sanitizedId = sanitizeInput(id);

            const response = await apiPost(
                `/orders/checkout-session/${sanitizedId}?url=${currentUrl}`,
                { shippingAddress: sanitizedAddress }
            );

            if (response.status === 'success' && response.session?.url) {

                window.open(response.session.url, '_self');
            } else {
                setError("Could not initialize payment session. Please try again.");
                setIsLoading(false);
            }
        } catch (err) {
            const safeError = sanitizeInput(err.message || 'Payment failed. Please try again.');
            setError(safeError);
            setIsLoading(false);
        }
    }, [id, clearUserCart, navigate]);

    const shippingForm = useFormik({
        initialValues: { city: '', details: '', phone: '' },
        onSubmit: checkOutSession,
        validationSchema: validationForm
    });

    return (
        <>
            <Helmet>
                <title>FreshCart</title>
                <meta name="description" content="Secure checkout - Enter shipping details" />
            </Helmet>

            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-32 pb-12 transition-colors duration-300">
                <div className="container w-11/12 lg:w-8/12 mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-2xl mx-auto"
                    >
                        {/* Header */}
                        <div className="text-center mb-8">
                            <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
                                Checkout
                            </h1>
                            <p className="text-gray-600 dark:text-gray-400">
                                Securely enter your shipping details to complete your order
                            </p>
                        </div>

                        {/* Main Card */}
                        <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-lg border border-gray-200 dark:border-gray-700 p-8">
                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="mb-6 p-4 text-sm text-red-800 dark:text-red-200 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 flex items-start gap-3"
                                    role="alert"
                                >
                                    <i className="fa-solid fa-circle-exclamation text-lg mt-0.5" aria-hidden="true"></i>
                                    <span>{error}</span>
                                </motion.div>
                            )}

                            <form onSubmit={shippingForm.handleSubmit} className="space-y-6" noValidate>
                                {/* Address Details */}
                                <div className="field-group">
                                    <label htmlFor="details" className="block text-sm font-bold text-gray-700 dark:text-gray-200 mb-2">
                                        <i className="fa-solid fa-location-dot text-green-500 mr-2" aria-hidden="true"></i>
                                        Address Details
                                    </label>
                                    <div className="relative">
                                        <textarea
                                            value={shippingForm.values.details}
                                            onChange={shippingForm.handleChange}
                                            onBlur={shippingForm.handleBlur}
                                            name="details"
                                            id="details"
                                            rows="3"
                                            disabled={isLoading}
                                            placeholder="Enter your full address (Street, Building, Floor, Apartment)"
                                            className={`w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition duration-200 outline-none resize-none ${shippingForm.errors.details && shippingForm.touched.details
                                                ? 'border-red-500'
                                                : ''
                                                }`}
                                        />
                                    </div>
                                    {shippingForm.touched.details && shippingForm.errors.details && (
                                        <p className="text-red-500 text-xs mt-1">{shippingForm.errors.details}</p>
                                    )}
                                </div>

                                {/* City */}
                                <div className="field-group">
                                    <label htmlFor="city" className="block text-sm font-bold text-gray-700 dark:text-gray-200 mb-2">
                                        <i className="fa-solid fa-city text-green-500 mr-2" aria-hidden="true"></i>
                                        City
                                    </label>
                                    <div className="relative">
                                        <input
                                            value={shippingForm.values.city}
                                            onChange={shippingForm.handleChange}
                                            onBlur={shippingForm.handleBlur}
                                            type="text"
                                            name="city"
                                            id="city"
                                            disabled={isLoading}
                                            placeholder="Enter your city"
                                            className={`w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition duration-200 outline-none ${shippingForm.errors.city && shippingForm.touched.city
                                                ? 'border-red-500'
                                                : ''
                                                }`}
                                        />
                                    </div>
                                    {shippingForm.touched.city && shippingForm.errors.city && (
                                        <p className="text-red-500 text-xs mt-1">{shippingForm.errors.city}</p>
                                    )}
                                </div>

                                {/* Phone Number */}
                                <div className="field-group">
                                    <label htmlFor="phone" className="block text-sm font-bold text-gray-700 dark:text-gray-200 mb-2">
                                        <i className="fa-solid fa-phone text-green-500 mr-2" aria-hidden="true"></i>
                                        Phone Number
                                    </label>
                                    <div className="relative">
                                        <input
                                            value={shippingForm.values.phone}
                                            onChange={shippingForm.handleChange}
                                            onBlur={shippingForm.handleBlur}
                                            type="tel"
                                            name="phone"
                                            id="phone"
                                            disabled={isLoading}
                                            placeholder="01XXXXXXXXX"
                                            className={`w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition duration-200 outline-none ${shippingForm.errors.phone && shippingForm.touched.phone
                                                ? 'border-red-500'
                                                : ''
                                                }`}
                                        />
                                    </div>
                                    {shippingForm.touched.phone && shippingForm.errors.phone && (
                                        <p className="text-red-500 text-xs mt-1">{shippingForm.errors.phone}</p>
                                    )}
                                </div>

                                {/* Buttons */}
                                <div className="flex gap-4 pt-4">
                                    <button
                                        type="button"
                                        onClick={() => navigate('/cart')}
                                        className="flex-1 py-3.5 border border-gray-600 text-gray-300 hover:text-white hover:border-gray-400 hover:bg-white/5 font-semibold rounded-xl transition-all flex items-center justify-center gap-2 outline-none"
                                    >
                                        <i className="fa-solid fa-arrow-left" aria-hidden="true"></i>
                                        Back to Cart
                                    </button>
                                    <motion.button
                                        whileTap={{ scale: 0.98 }}
                                        disabled={!(shippingForm.isValid && shippingForm.dirty) || isLoading}
                                        type="submit"
                                        className="flex-1 py-3.5 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-green-600/30 flex items-center justify-center gap-2 outline-none transition-colors"
                                    >
                                        {isLoading ? (
                                            <>
                                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                                <span>Processing...</span>
                                            </>
                                        ) : (
                                            <>
                                                <i className="fa-solid fa-credit-card" aria-hidden="true"></i>
                                                <span>Proceed to Payment</span>
                                            </>
                                        )}
                                    </motion.button>
                                </div>
                            </form>
                        </div>

                        {/* Secure Gateway Footer */}
                        <div className="mt-6 text-center">
                            <i className="fa-solid fa-shield-halved text-blue-500 text-2xl mb-2 block mx-auto"></i>
                            <p className="text-sm font-medium text-gray-400">
                                Secure Payment Gateway
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </>
    );
}
