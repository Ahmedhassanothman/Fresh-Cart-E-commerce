import React, { useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Footer from '../Footer/Footer';

import { sanitizeInput, checkRateLimit } from "../../utils/security";
import { apiPost } from "../../utils/apiClient";

const RATE_LIMIT_KEY = 'checkout';

export default function ShippingDetails() {
    const navigate = useNavigate();
    const { id } = useParams();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const validationForm = Yup.object({
        city: Yup.string()
            .min(2, 'City must be at least 2 characters')
            .max(50, 'City is too long')
            .required('City is required')
            .test('no-html', 'HTML tags are not allowed', (val) => val === sanitizeInput(val)),
        details: Yup.string()
            .min(5, 'Details must be at least 5 characters')
            .max(200, 'Address details are too long')
            .required('Details are required')
            .test('no-html', 'HTML tags are not allowed', (val) => val === sanitizeInput(val)),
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
    }, [id]);

    const shippingForm = useFormik({
        initialValues: { city: '', details: '', phone: '' },
        onSubmit: checkOutSession,
        validationSchema: validationForm
    });

    return (
        <>
            <Helmet>
                <title>Checkout | FreshCart</title>
                <meta name="description" content="Secure checkout - Enter shipping details" />
            </Helmet>

            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-32 pb-12 transition-colors duration-300">
                <div className="container w-11/12 lg:w-8/12 mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-2xl mx-auto"
                    >
                        {}
                        <div className="text-center mb-8">
                            <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
                                Checkout
                            </h1>
                            <p className="text-gray-600 dark:text-gray-400">
                                Securely enter your shipping details to complete your order
                            </p>
                        </div>

                        {}
                        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-lg border border-gray-200 dark:border-gray-700 p-8">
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
                                {}
                                <div className="field-group">
                                    <label htmlFor="details" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                        <i className="fa-solid fa-location-dot text-main mr-2" aria-hidden="true"></i>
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
                                            className={`w-full px-4 py-3 rounded-xl border-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-main/50 focus:border-main transition duration-200 outline-none resize-none ${shippingForm.errors.details && shippingForm.touched.details
                                                ? 'border-red-500'
                                                : 'border-gray-200 dark:border-gray-600'
                                                }`}
                                            aria-invalid={shippingForm.errors.details && shippingForm.touched.details}
                                            aria-describedby={shippingForm.errors.details && shippingForm.touched.details ? "details-error" : undefined}
                                        />
                                    </div>
                                    {shippingForm.touched.details && shippingForm.errors.details && (
                                        <motion.p
                                            id="details-error"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            className="text-red-500 dark:text-red-400 text-xs mt-2 flex items-center gap-1"
                                            role="alert"
                                        >
                                            <i className="fa-solid fa-circle-exclamation" aria-hidden="true"></i>
                                            {shippingForm.errors.details}
                                        </motion.p>
                                    )}
                                </div>

                                {}
                                <div className="field-group">
                                    <label htmlFor="city" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                        <i className="fa-solid fa-city text-main mr-2" aria-hidden="true"></i>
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
                                            className={`w-full px-4 py-3 rounded-xl border-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-main/50 focus:border-main transition duration-200 outline-none ${shippingForm.errors.city && shippingForm.touched.city
                                                ? 'border-red-500'
                                                : 'border-gray-200 dark:border-gray-600'
                                                }`}
                                            aria-invalid={shippingForm.errors.city && shippingForm.touched.city}
                                            aria-describedby={shippingForm.errors.city && shippingForm.touched.city ? "city-error" : undefined}
                                        />
                                    </div>
                                    {shippingForm.touched.city && shippingForm.errors.city && (
                                        <motion.p
                                            id="city-error"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            className="text-red-500 dark:text-red-400 text-xs mt-2 flex items-center gap-1"
                                            role="alert"
                                        >
                                            <i className="fa-solid fa-circle-exclamation" aria-hidden="true"></i>
                                            {shippingForm.errors.city}
                                        </motion.p>
                                    )}
                                </div>

                                {}
                                <div className="field-group">
                                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                        <i className="fa-solid fa-phone text-main mr-2" aria-hidden="true"></i>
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
                                            className={`w-full px-4 py-3 rounded-xl border-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-main/50 focus:border-main transition duration-200 outline-none ${shippingForm.errors.phone && shippingForm.touched.phone
                                                ? 'border-red-500'
                                                : 'border-gray-200 dark:border-gray-600'
                                                }`}
                                            aria-invalid={shippingForm.errors.phone && shippingForm.touched.phone}
                                            aria-describedby={shippingForm.errors.phone && shippingForm.touched.phone ? "phone-error" : undefined}
                                        />
                                    </div>
                                    {shippingForm.touched.phone && shippingForm.errors.phone && (
                                        <motion.p
                                            id="phone-error"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            className="text-red-500 dark:text-red-400 text-xs mt-2 flex items-center gap-1"
                                            role="alert"
                                        >
                                            <i className="fa-solid fa-circle-exclamation" aria-hidden="true"></i>
                                            {shippingForm.errors.phone}
                                        </motion.p>
                                    )}
                                </div>

                                {}
                                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                                    <button
                                        type="button"
                                        onClick={() => navigate('/cart')}
                                        className="flex-1 py-3.5 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 font-bold rounded-xl transition-all flex items-center justify-center gap-2 outline-none focus:ring-2 focus:ring-gray-300"
                                    >
                                        <i className="fa-solid fa-arrow-left" aria-hidden="true"></i>
                                        Back to Cart
                                    </button>
                                    <motion.button
                                        whileTap={{ scale: 0.98 }}
                                        disabled={!(shippingForm.isValid && shippingForm.dirty) || isLoading}
                                        type="submit"
                                        className="flex-1 py-3.5 bg-main hover:bg-green-700 transition-all duration-200 text-white font-bold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-main/30 flex items-center justify-center gap-2 outline-none focus:ring-2 focus:ring-main/50"
                                        aria-busy={isLoading}
                                    >
                                        {isLoading ? (
                                            <>
                                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" role="status" aria-label="Loading"></div>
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

                        {}
                        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-800 rounded-xl text-center">
                            <i className="fa-solid fa-shield-halved text-blue-600 dark:text-blue-400 text-xl mb-2" aria-hidden="true"></i>
                            <p className="text-sm font-medium text-blue-800 dark:text-blue-300">
                                Secure Payment Gateway
                            </p>
                            <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                                Your payment information is encrypted and never stored on our servers.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
            <Footer />
        </>
    );
}
