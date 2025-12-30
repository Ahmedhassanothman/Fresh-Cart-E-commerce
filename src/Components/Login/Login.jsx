import { useFormik } from "formik";
import * as Yup from "yup";
import React, { useContext, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../Context/AuthContextProvider";
import { Helmet } from "react-helmet-async";

export default function Login() {
  const { setToken } = useContext(AuthContext);
  const [errorMessage, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const baseUrl = "https://ecommerce.routemisr.com";
  const navigate = useNavigate();

  const validationYup = Yup.object({
    email: Yup.string().required("Email Required").email("Enter a valid Email"),
    password: Yup.string().required("Password Required"),
  });

  const loginForm = useFormik({
    initialValues: { email: "", password: "" },
    onSubmit: loginApi,
    validationSchema: validationYup,
  });

  async function loginApi(data) {
    setIsLoading(true);
    axios.post(`${baseUrl}/api/v1/auth/signin`, data)
      .then((req) => {
        if (req.data.message === "success") {
          setToken(req.data.token);
          localStorage.setItem("token", req.data.token);
          navigate("/");
        }
      })
      .catch((err) => {
        setError(err.response?.data?.message || "Invalid email or password");
      })
      .finally(() => {
        setIsLoading(false);
      });
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-500 py-12 px-4 sm:px-6 lg:px-8">
      <Helmet>
        <title>Login | FreshCart</title>
      </Helmet>

      <div className="w-full max-w-md p-10 rounded-[30px] bg-white dark:bg-gray-900 shadow-2xl dark:shadow-main/5 border border-gray-100 dark:border-gray-800 transition-all">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-black text-gray-900 dark:text-white mb-2 tracking-tight">Welcome Back</h2>
          <p className="text-gray-500 dark:text-gray-400">Login to your account to continue</p>
        </div>

        {errorMessage && (
          <div className="mb-6 p-4 text-sm text-red-600 rounded-2xl bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 animate-fade-in flex items-center gap-3">
            <i className="fa-solid fa-circle-exclamation"></i>
            {errorMessage}
          </div>
        )}

        <form onSubmit={loginForm.handleSubmit} className="space-y-6">
          <div className="group">
            <label className="block text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2 ml-1">Email Address</label>
            <div className="relative">
              <input
                value={loginForm.values.email}
                onChange={loginForm.handleChange}
                onBlur={loginForm.handleBlur}
                type="email"
                id="email"
                name="email"
                placeholder="yours@example.com"
                className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-gray-800 border-none text-gray-800 dark:text-white focus:ring-2 focus:ring-main transition-all outline-none"
              />
              <i className="fa-solid fa-envelope absolute right-5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-main transition-colors"></i>
            </div>
            {loginForm.touched.email && loginForm.errors.email && (
              <p className="text-red-500 text-xs mt-2 ml-1 font-medium">{loginForm.errors.email}</p>
            )}
          </div>

          <div className="group">
            <label className="block text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2 ml-1">Password</label>
            <div className="relative">
              <input
                value={loginForm.values.password}
                onChange={loginForm.handleChange}
                onBlur={loginForm.handleBlur}
                type="password"
                name="password"
                id="password"
                placeholder="••••••••"
                className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-gray-800 border-none text-gray-800 dark:text-white focus:ring-2 focus:ring-main transition-all outline-none"
              />
              <i className="fa-solid fa-lock absolute right-5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-main transition-colors"></i>
            </div>
            {loginForm.touched.password && loginForm.errors.password && (
              <p className="text-red-500 text-xs mt-2 ml-1 font-medium">{loginForm.errors.password}</p>
            )}
          </div>

          <div className="flex justify-end">
            <Link to="/forgetPassword" size="sm" className="text-sm font-bold text-main hover:text-green-600 transition-colors">
              Forgot Password?
            </Link>
          </div>

          <button
            disabled={!(loginForm.isValid && loginForm.dirty) || isLoading}
            type="submit"
            className="w-full py-4 bg-main hover:bg-green-600 transition duration-300 text-white font-bold rounded-2xl shadow-lg shadow-main/30 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : null}
            Login now
          </button>

          <p className="text-center text-gray-500 dark:text-gray-400 text-sm mt-8">
            Don't have an account yet?{" "}
            <Link to="/register" className="text-main font-bold hover:underline">
              Create an account
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

