/**
 * Refactored Login Component - Production Ready
 * Security hardened with input validation, rate limiting, and sanitization
 */

import { useFormik } from "formik";
import * as Yup from "yup";
import React, { useContext, useState, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../Context/AuthContextProvider";
import { ThemeContext } from "../Context/ThemeContextProvider";
import { Helmet } from "react-helmet";
import { motion } from "framer-motion";
import logoImg from '../../assets/images/fresh cart-logo.svg';
import logoWhite from '../../assets/images/freshcart-logo-white.svg';

// Security utilities
import {
    sanitizeInput,
    sanitizeToken,
    checkRateLimit,
    clearRateLimit,
    secureStorage,
    isValidEmail
} from '../../utils/security';
import { apiPost } from '../../utils/apiClient';

// Constants
const RATE_LIMIT_KEY = 'login';
const MAX_LOGIN_ATTEMPTS = 5;
const RATE_LIMIT_WINDOW = 60000; // 1 minute

export default function Login() {
    const { setToken } = useContext(AuthContext);
    const { isDarkMode } = useContext(ThemeContext);
    const [errorMessage, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    /**
     * Validation schema with enhanced security
     */
    const validationSchema = Yup.object({
        email: Yup.string()
            .required("Email is required")
            .email("Please enter a valid email address")
            .max(254, "Email is too long")
            .test('valid-email', 'Invalid email format', (value) => {
                return value ? isValidEmail(value) : false;
            }),
        password: Yup.string()
            .required("Password is required")
            .min(8, "Password must be at least 8 characters")
            .max(128, "Password is too long")
            .matches(
                /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                "Password must contain uppercase, lowercase, number and special character"
            ),
    });

    /**
     * Secure login handler with rate limiting and input sanitization
     */
    const loginApi = useCallback(async (data) => {
        // Rate limit check
        if (!checkRateLimit(RATE_LIMIT_KEY, MAX_LOGIN_ATTEMPTS, RATE_LIMIT_WINDOW)) {
            setError('Too many login attempts. Please wait 1 minute before trying again.');
            return;
        }

        setIsLoading(true);
        setError(null);

        try {
            // Sanitize inputs (except password which is hashed on backend)
            const sanitizedData = {
                email: sanitizeInput(data.email.toLowerCase().trim()),
                password: data.password, // Don't sanitize password
            };

            // Make secure API call
            const response = await apiPost('/auth/signin', sanitizedData, {
                rateLimitKey: RATE_LIMIT_KEY,
            });

            // Validate response
            if (response.message === "success" && response.token) {
                // Sanitize and validate token
                const token = sanitizeToken(response.token);

                if (!token) {
                    setError('Invalid authentication response. Please try again.');
                    return;
                }

                // Store token securely
                secureStorage.setItem('token', token);
                setToken(token);

                // Clear rate limit on successful login
                clearRateLimit(RATE_LIMIT_KEY);

                // Navigate to home
                navigate('/');
            } else {
                setError('Login failed. Please check your credentials.');
            }
        } catch (err) {
            // Handle errors securely
            const errorMsg = sanitizeInput(
                err.message || 'Login failed. Please try again.'
            );
            setError(errorMsg);

            // Log errors only in development
            if (process.env.NODE_ENV === 'development') {
                console.error('Login error:', err);
            }
        } finally {
            setIsLoading(false);
        }
    }, [setToken, navigate]);

    // Formik form handler
    const loginForm = useFormik({
        initialValues: { email: "", password: "" },
        validateOnChange: true,
        validateOn Blur: true,
        validationSchema,
        onSubmit: loginApi,
    });

    /**
     * Toggle password visibility
     */
    const togglePasswordVisibility = useCallback(() => {
        setShowPassword(prev => !prev);
    }, []);

    return (
        <>
            <Helmet>
                <title>Login | FreshCart</title>
                <meta name="description" content="Login to your FreshCart account" />
                <meta name="robots" content="noindex, nofollow" /> {/* Don't index login page */}
            </Helmet>

            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="max-w-md w-full space-y-8"
                >
                    {/* Logo & Header */}
                    <div className="text-center">
                        <motion.img
                            initial={{ scale: 0.8 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 0.3 }}
                            src={isDarkMode ? logoWhite : logoImg}
                            alt="FreshCart Logo"
                            className="mx-auto h-12 w-auto"
                        />
                        <h2 className="mt-6 text-3xl font-extrabold text-gray-900 dark:text-white">
                            Welcome Back!
                        </h2>
                        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                            Sign in to continue shopping
                        </p>
                    </div>

                    {/* Form Card */}
                    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-200 dark:border-gray-700 transition-colors duration-300">
                        {errorMessage && (
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="mb-6 p-4 text-sm text-red-800 dark:text-red-200 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 flex items-start gap-3"
                                role="alert"
                                aria-live="polite"
                            >
                                <i className="fa-solid fa-circle-exclamation text-lg mt-0.5" aria-hidden="true"></i>
                                <span>{errorMessage}</span>
                            </motion.div>
                        )}

                        <form onSubmit={loginForm.handleSubmit} className="space-y-6" noValidate>
                            {/* Email Field */}
                            <div>
                                <label
                                    htmlFor="email"
                                    className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2"
                                >
                                    Email Address
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <i className="fa-solid fa-envelope text-gray-400 dark:text-gray-500" aria-hidden="true"></i>
                                    </div>
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        autoComplete="email"
                                        required
                                        aria-required="true"
                                        aria-invalid={!!(loginForm.touched.email && loginForm.errors.email)}
                                        aria-describedby={loginForm.errors.email ? "email-error" : undefined}
                                        value={loginForm.values.email}
                                        onChange={loginForm.handleChange}
                                        onBlur={loginForm.handleBlur}
                                        placeholder="Enter your email"
                                        className="w-full pl-11 pr-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-main/50 focus:border-main transition duration-200 outline-none"
                                        disabled={isLoading}
                                    />
                                </div>
                                {loginForm.touched.email && loginForm.errors.email && (
                                    <motion.p
                                        id="email-error"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="text-red-500 dark:text-red-400 text-xs mt-2 flex items-center gap-1"
                                        role="alert"
                                    >
                                        <i className="fa-solid fa-circle-exclamation" aria-hidden="true"></i>
                                        {loginForm.errors.email}
                                    </motion.p>
                                )}
                            </div>

                            {/* Password Field */}
                            <div>
                                <label
                                    htmlFor="password"
                                    className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2"
                                >
                                    Password
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <i className="fa-solid fa-lock text-gray-400 dark:text-gray-500" aria-hidden="true"></i>
                                    </div>
                                    <input
                                        id="password"
                                        name="password"
                                        type={showPassword ? "text" : "password"}
                                        autoComplete="current-password"
                                        required
                                        aria-required="true"
                                        aria-invalid={!!(loginForm.touched.password && loginForm.errors.password)}
                                        aria-describedby={loginForm.errors.password ? "password-error" : undefined}
                                        value={loginForm.values.password}
                                        onChange={loginForm.handleChange}
                                        onBlur={loginForm.handleBlur}
                                        placeholder="Enter your password"
                                        className="w-full pl-11 pr-12 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-main/50 focus:border-main transition duration-200 outline-none"
                                        disabled={isLoading}
                                    />
                                    <button
                                        type="button"
                                        onClick={togglePasswordVisibility}
                                        aria-label={showPassword ? "Hide password" : "Show password"}
                                        className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 focus:outline-none focus:ring-2 focus:ring-main/50 rounded"
                                        disabled={isLoading}
                                    >
                                        <i className={`fa-solid ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`} aria-hidden="true"></i>
                                    </button>
                                </div>
                                {loginForm.touched.password && loginForm.errors.password && (
                                    <motion.p
                                        id="password-error"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="text-red-500 dark:text-red-400 text-xs mt-2 flex items-center gap-1"
                                        role="alert"
                                    >
                                        <i className="fa-solid fa-circle-exclamation" aria-hidden="true"></i>
                                        {loginForm.errors.password}
                                    </motion.p>
                                )}
                            </div>

                            {/* Forgot Password */}
                            <div className="flex items-center justify-end">
                                <Link
                                    to="/forgetPassword"
                                    className="text-sm font-medium text-main hover:text-green-700 transition-colors focus:outline-none focus:ring-2 focus:ring-main/50 rounded px-1"
                                >
                                    Forgot your password?
                                </Link>
                            </div>

                            {/* Submit Button */}
                            <motion.button
                                whileTap={{ scale: 0.98 }}
                                disabled={!(loginForm.isValid && loginForm.dirty) || isLoading}
                                type="submit"
                                className="w-full py-3.5 bg-main hover:bg-green-700 transition-all duration-200 text-white font-bold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-main/30 flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-main/50 focus:ring-offset-2"
                                aria-busy={isLoading}
                            >
                                {isLoading ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" role="status" aria-label="Loading"></div>
                                        <span>Signing in...</span>
                                    </>
                                ) : (
                                    <>
                                        <i className="fa-solid fa-right-to-bracket" aria-hidden="true"></i>
                                        <span>Sign In</span>
                                    </>
                                )}
                            </motion.button>
                        </form>

                        {/* Sign Up Link */}
                        <div className="mt-6 text-center">
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                Don't have an account?{" "}
                                <Link
                                    to="/register"
                                    className="font-semibold text-main hover:text-green-700 transition-colors focus:outline-none focus:ring-2 focus:ring-main/50 rounded px-1"
                                >
                                    Create one now
                                </Link>
                            </p>
                        </div>
                    </div>

                    {/* Features */}
                    <div className="grid grid-cols-3 gap-4 text-center">
                        <div className="flex flex-col items-center">
                            <div className="w-10 h-10 bg-main/10 dark:bg-main/20 rounded-full flex items-center justify-center mb-2">
                                <i className="fa-solid fa-shield-halved text-main" aria-hidden="true"></i>
                            </div>
                            <span className="text-xs text-gray-600 dark:text-gray-400">Secure</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="w-10 h-10 bg-main/10 dark:bg-main/20 rounded-full flex items-center justify-center mb-2">
                                <i className="fa-solid fa-bolt text-main" aria-hidden="true"></i>
                            </div>
                            <span className="text-xs text-gray-600 dark:text-gray-400">Fast</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="w-10 h-10 bg-main/10 dark:bg-main/20 rounded-full flex items-center justify-center mb-2">
                                <i className="fa-solid fa-truck-fast text-main" aria-hidden="true"></i>
                            </div>
                            <span className="text-xs text-gray-600 dark:text-gray-400">Reliable</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </>
    );
}
