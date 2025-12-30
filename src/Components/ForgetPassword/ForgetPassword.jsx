import { useFormik } from "formik";
import * as Yup from "yup";
import React, { useState, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";

import { sanitizeInput, checkRateLimit } from "../../utils/security";
import { apiPost } from "../../utils/apiClient";

const RATE_LIMIT_KEY = 'forget-password';

export default function ForgetPassword() {
  const [errorMessage, setError] = useState(null);
  const [isCodeSent, setIsCodeSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const emailSchema = Yup.object({
    email: Yup.string().required("Email Required").email("Enter a valid Email").max(254),
  });

  const codeSchema = Yup.object({
    resetCode: Yup.string()
      .required("Reset Code Required")
      .matches(/^[0-9a-zA-Z]+$/, "Invalid code format"),
  });

  const requestResetCode = useCallback(async (values) => {
    if (!checkRateLimit(RATE_LIMIT_KEY, 3, 3600000)) {
      setError("Too many password reset requests. Please check your email or try again later.");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const sanitizedData = { email: sanitizeInput(values.email.toLowerCase().trim()) };
      const response = await apiPost('/auth/forgotPasswords', sanitizedData);

      if (response.statusMsg === "success") {
        setIsCodeSent(true);
      } else {
        setError(sanitizeInput(response.message || "Failed to send reset code."));
      }
    } catch (err) {
      setError(sanitizeInput(err.message || "An error occurred. Please try again."));
    } finally {
      setIsLoading(false);
    }
  }, []);

  const verifyCode = useCallback(async (values) => {
    setIsLoading(true);
    setError(null);

    try {
      const sanitizedData = { resetCode: sanitizeInput(values.resetCode.trim()) };
      const response = await apiPost('/auth/verifyResetCode', sanitizedData);

      if (response.status === "Success") {
        navigate("/updatePassword");
      } else {
        setError(sanitizeInput(response.message || "Invalid reset code."));
      }
    } catch (err) {
      setError(sanitizeInput(err.message || "Verification failed."));
    } finally {
      setIsLoading(false);
    }
  }, [navigate]);

  const emailForm = useFormik({
    initialValues: { email: "" },
    onSubmit: requestResetCode,
    validationSchema: emailSchema,
  });

  const codeForm = useFormik({
    initialValues: { resetCode: "" },
    onSubmit: verifyCode,
    validationSchema: codeSchema,
  });

  return (
    <>
      <Helmet>
        <title>Recover Account | FreshCart</title>
        <meta name="description" content="Securely recover your account access" />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 pt-20 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md bg-white dark:bg-gray-800 p-8 shadow-2xl rounded-3xl border border-gray-100 dark:border-gray-700"
        >
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-main/10 dark:bg-main/20 rounded-2xl flex items-center justify-center mx-auto mb-4 rotate-3">
              <i className="fa-solid fa-shield-heart text-2xl text-main"></i>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
              Account Recovery
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
              {!isCodeSent
                ? "Enter your email to receive a secure recovery code"
                : "Enter the code we sent to your email address"}
            </p>
          </div>

          {errorMessage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-6 p-4 text-sm text-red-800 dark:text-red-200 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 flex items-start gap-3"
              role="alert"
            >
              <i className="fa-solid fa-circle-exclamation text-lg mt-0.5"></i>
              <span>{errorMessage}</span>
            </motion.div>
          )}

          <AnimatePresence mode="wait">
            {!isCodeSent ? (
              <motion.form
                key="email-form"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                onSubmit={emailForm.handleSubmit}
                className="space-y-6"
                noValidate
              >
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Registered Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    disabled={isLoading}
                    value={emailForm.values.email}
                    onChange={emailForm.handleChange}
                    onBlur={emailForm.handleBlur}
                    placeholder="example@mail.com"
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-main/50 focus:border-main bg-white dark:bg-gray-700 text-gray-900 dark:text-white outline-none transition-all"
                    aria-invalid={emailForm.touched.email && !!emailForm.errors.email}
                  />
                  {emailForm.touched.email && emailForm.errors.email && (
                    <p className="text-red-500 text-xs mt-2 flex items-center gap-1">
                      <i className="fa-solid fa-circle-exclamation"></i>
                      {emailForm.errors.email}
                    </p>
                  )}
                </div>

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  disabled={!(emailForm.isValid && emailForm.dirty) || isLoading}
                  type="submit"
                  className="w-full py-3.5 bg-main hover:bg-green-700 text-white font-bold rounded-xl transition-all disabled:opacity-50 shadow-lg shadow-main/20 flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <i className="fa-solid fa-paper-plane"></i>
                      <span>Send Recovery Code</span>
                    </>
                  )}
                </motion.button>
              </motion.form>
            ) : (
              <motion.form
                key="code-form"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                onSubmit={codeForm.handleSubmit}
                className="space-y-6"
                noValidate
              >
                <div>
                  <label htmlFor="resetCode" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Security Code
                  </label>
                  <input
                    id="resetCode"
                    name="resetCode"
                    type="text"
                    autoComplete="one-time-code"
                    disabled={isLoading}
                    value={codeForm.values.resetCode}
                    onChange={codeForm.handleChange}
                    onBlur={codeForm.handleBlur}
                    placeholder="Enter code"
                    className="w-full px-4 py-3 text-center text-xl tracking-[0.5em] font-mono rounded-xl border-2 border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-main/50 focus:border-main bg-white dark:bg-gray-700 text-gray-900 dark:text-white outline-none transition-all"
                    aria-invalid={codeForm.touched.resetCode && !!codeForm.errors.resetCode}
                  />
                  {codeForm.touched.resetCode && codeForm.errors.resetCode && (
                    <p className="text-red-500 text-xs mt-2 text-center flex items-center justify-center gap-1">
                      <i className="fa-solid fa-circle-exclamation"></i>
                      {codeForm.errors.resetCode}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-3">
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    disabled={!(codeForm.isValid && codeForm.dirty) || isLoading}
                    type="submit"
                    className="w-full py-3.5 bg-main hover:bg-green-700 text-white font-bold rounded-xl transition-all disabled:opacity-50 shadow-lg shadow-main/20 flex items-center justify-center gap-2"
                  >
                    {isLoading ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <>
                        <i className="fa-solid fa-circle-check"></i>
                        <span>Verify Code</span>
                      </>
                    )}
                  </motion.button>

                  <button
                    type="button"
                    onClick={() => setIsCodeSent(false)}
                    className="text-sm text-gray-500 hover:text-main transition-colors text-center font-medium"
                  >
                    Change Email
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

          <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-700 text-center">
            <Link to="/login" className="text-sm text-main hover:underline font-semibold flex items-center justify-center gap-2">
              <i className="fa-solid fa-arrow-left text-xs"></i>
              Back to Login
            </Link>
          </div>
        </motion.div>
      </div>
    </>
  );
}
