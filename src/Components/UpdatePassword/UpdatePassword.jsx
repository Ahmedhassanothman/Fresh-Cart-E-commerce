import { useFormik } from "formik";
import * as Yup from "yup";
import React, { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";

import { sanitizeInput, checkRateLimit } from "../../utils/security";
import { apiPut } from "../../utils/apiClient";

const RATE_LIMIT_KEY = 'update-password';

export default function UpdatePassword() {
  const [errorMessage, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const validationYup = Yup.object({
    email: Yup.string()
      .required("Email Required")
      .email("Enter a valid Email")
      .max(254, "Email is too long"),
    newPassword: Yup.string()
      .required("New Password Required")
      .matches(
        /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        "Password must be at least 8 characters with uppercase, lowercase, number and special character"
      ),
  });

  const updatePassword = useCallback(async (values) => {
    if (!checkRateLimit(RATE_LIMIT_KEY, 3, 300000)) {
      setError("Too many attempts. Please wait 5 minutes.");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {

      const sanitizedData = {
        email: sanitizeInput(values.email.toLowerCase().trim()),
        newPassword: values.newPassword,
      };

      const response = await apiPut('/auth/resetPassword', sanitizedData);

      if (response.token) {

        navigate("/login");
      } else {
        setError("Update failed. Please try again.");
      }
    } catch (err) {
      const safeErrorMsg = sanitizeInput(
        err.message || "Update failed. Please check your information."
      );
      setError(safeErrorMsg);
    } finally {
      setIsLoading(false);
    }
  }, [navigate]);

  const updateForm = useFormik({
    initialValues: { email: "", newPassword: "" },
    onSubmit: updatePassword,
    validationSchema: validationYup,
  });

  return (
    <>
      <Helmet>
        <title>Update Password | FreshCart</title>
        <meta name="description" content="Securely update your FreshCart password" />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md p-8 bg-white dark:bg-gray-800 shadow-xl rounded-2xl border border-gray-100 dark:border-gray-700 mx-4"
        >
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-main/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fa-solid fa-key text-2xl text-main"></i>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
              Update Password
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
              Securely set your new account password
            </p>
          </div>

          {errorMessage && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="mb-6 p-4 text-sm text-red-800 dark:text-red-200 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 flex items-start gap-3"
              role="alert"
            >
              <i className="fa-solid fa-circle-exclamation text-lg mt-0.5" aria-hidden="true"></i>
              <span>{errorMessage}</span>
            </motion.div>
          )}

          <form onSubmit={updateForm.handleSubmit} className="space-y-6" noValidate>
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={updateForm.values.email}
                onChange={updateForm.handleChange}
                onBlur={updateForm.handleBlur}
                disabled={isLoading}
                placeholder="Enter your registered email"
                className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-main/50 focus:border-main bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all outline-none"
                aria-invalid={updateForm.touched.email && !!updateForm.errors.email}
              />
              {updateForm.touched.email && updateForm.errors.email && (
                <p className="text-red-500 text-xs mt-2 flex items-center gap-1">
                  <i className="fa-solid fa-circle-exclamation"></i>
                  {updateForm.errors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="newPassword" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                New Password
              </label>
              <input
                id="newPassword"
                name="newPassword"
                type="password"
                autoComplete="new-password"
                value={updateForm.values.newPassword}
                onChange={updateForm.handleChange}
                onBlur={updateForm.handleBlur}
                disabled={isLoading}
                placeholder="Enter new strong password"
                className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-main/50 focus:border-main bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all outline-none"
                aria-invalid={updateForm.touched.newPassword && !!updateForm.errors.newPassword}
              />
              {updateForm.touched.newPassword && updateForm.errors.newPassword && (
                <p className="text-red-500 text-xs mt-2 flex items-center gap-1">
                  <i className="fa-solid fa-circle-exclamation"></i>
                  {updateForm.errors.newPassword}
                </p>
              )}
            </div>

            <motion.button
              whileTap={{ scale: 0.98 }}
              disabled={!(updateForm.isValid && updateForm.dirty) || isLoading}
              type="submit"
              className="w-full py-3.5 bg-main hover:bg-green-700 transition-all duration-200 text-white font-bold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-main/30 flex items-center justify-center gap-2"
              aria-busy={isLoading}
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <i className="fa-solid fa-check-circle"></i>
                  <span>Update Password</span>
                </>
              )}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </>
  );
}
