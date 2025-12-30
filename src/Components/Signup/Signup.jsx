import { useFormik } from "formik";
import * as Yup from "yup";
import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";

export default function SignUp() {
  const [errorMessage, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const baseUrl = "https://ecommerce.routemisr.com";
  const navigate = useNavigate();

  const validationYup = Yup.object({
    name: Yup.string()
      .required("Name Required")
      .min(3, "Name must be at least 3 characters")
      .max(16, "Name must be at most 16 characters"),
    email: Yup.string().required("Email Required").email("Enter a valid Email"),
    password: Yup.string()
      .required("Password Required")
      .matches(
        /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        "Password must be at least 8 characters, include uppercase, lowercase, number and special character"
      ),
    rePassword: Yup.string()
      .required("Confirm Password")
      .oneOf([Yup.ref("password")], "Passwords must match"),
    phone: Yup.string()
      .required("Phone Required")
      .matches(/^(01)(0|1|2|5)[0-9]{8}$/, "Enter a valid Egyptian phone number"),
  });

  const registerForm = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
    },
    onSubmit: registerApi,
    validationSchema: validationYup,
  });

  async function registerApi(data) {
    setIsLoading(true);
    axios.post(`${baseUrl}/api/v1/auth/signup`, data)
      .then((req) => {
        if (req.data.message === "success") {
          navigate("/Login");
        }
      })
      .catch((err) => {
        setError(err.response?.data?.message || "Registration failed");
      })
      .finally(() => {
        setIsLoading(false);
      });
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-500 py-12 px-4 sm:px-6 lg:px-8 pt-32">
      <Helmet>
        <title>Register | FreshCart</title>
      </Helmet>

      <div className="w-full max-w-lg p-10 rounded-[40px] bg-white dark:bg-gray-900 shadow-2xl dark:shadow-main/5 border border-gray-100 dark:border-gray-800 transition-all">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-black text-gray-900 dark:text-white mb-2 tracking-tight">Create Account</h2>
          <p className="text-gray-500 dark:text-gray-400">Join our community and start shopping</p>
        </div>

        {errorMessage && (
          <div className="mb-6 p-4 text-sm text-red-600 rounded-2xl bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 animate-fade-in flex items-center gap-3">
            <i className="fa-solid fa-circle-exclamation"></i>
            {errorMessage}
          </div>
        )}

        <form onSubmit={registerForm.handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="group">
              <label className="block text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2 ml-1">Full Name</label>
              <input
                value={registerForm.values.name}
                onChange={registerForm.handleChange}
                onBlur={registerForm.handleBlur}
                type="text"
                name="name"
                id="name"
                placeholder="John Doe"
                className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-gray-800 border-none text-gray-800 dark:text-white focus:ring-2 focus:ring-main transition-all outline-none"
              />
              {registerForm.touched.name && registerForm.errors.name && (
                <p className="text-red-500 text-[10px] mt-1 ml-1 font-medium">{registerForm.errors.name}</p>
              )}
            </div>

            <div className="group">
              <label className="block text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2 ml-1">Phone Number</label>
              <input
                value={registerForm.values.phone}
                onChange={registerForm.handleChange}
                onBlur={registerForm.handleBlur}
                type="tel"
                name="phone"
                id="phone"
                placeholder="01xxxxxxxxx"
                className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-gray-800 border-none text-gray-800 dark:text-white focus:ring-2 focus:ring-main transition-all outline-none"
              />
              {registerForm.touched.phone && registerForm.errors.phone && (
                <p className="text-red-500 text-[10px] mt-1 ml-1 font-medium">{registerForm.errors.phone}</p>
              )}
            </div>
          </div>

          <div className="group">
            <label className="block text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2 ml-1">Email Address</label>
            <input
              value={registerForm.values.email}
              onChange={registerForm.handleChange}
              onBlur={registerForm.handleBlur}
              type="email"
              name="email"
              id="email"
              placeholder="yours@example.com"
              className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-gray-800 border-none text-gray-800 dark:text-white focus:ring-2 focus:ring-main transition-all outline-none"
            />
            {registerForm.touched.email && registerForm.errors.email && (
              <p className="text-red-500 text-[10px] mt-1 ml-1 font-medium">{registerForm.errors.email}</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="group">
              <label className="block text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2 ml-1">Password</label>
              <input
                value={registerForm.values.password}
                onChange={registerForm.handleChange}
                onBlur={registerForm.handleBlur}
                type="password"
                name="password"
                id="password"
                placeholder="••••••••"
                className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-gray-800 border-none text-gray-800 dark:text-white focus:ring-2 focus:ring-main transition-all outline-none"
              />
              {registerForm.touched.password && registerForm.errors.password && (
                <p className="text-red-500 text-[10px] mt-1 ml-1 font-medium line-clamp-2">{registerForm.errors.password}</p>
              )}
            </div>

            <div className="group">
              <label className="block text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2 ml-1">Confirm</label>
              <input
                value={registerForm.values.rePassword}
                onChange={registerForm.handleChange}
                onBlur={registerForm.handleBlur}
                type="password"
                name="rePassword"
                id="rePassword"
                placeholder="••••••••"
                className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-gray-800 border-none text-gray-800 dark:text-white focus:ring-2 focus:ring-main transition-all outline-none"
              />
              {registerForm.touched.rePassword && registerForm.errors.rePassword && (
                <p className="text-red-500 text-[10px] mt-1 ml-1 font-medium">{registerForm.errors.rePassword}</p>
              )}
            </div>
          </div>

          <button
            disabled={!(registerForm.isValid && registerForm.dirty) || isLoading}
            type="submit"
            className="w-full py-4 bg-main hover:bg-green-600 transition duration-300 text-white font-bold rounded-2xl shadow-lg shadow-main/30 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-4"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : null}
            Create Account
          </button>

          <p className="text-center text-gray-500 dark:text-gray-400 text-sm mt-8">
            Already have an account?{" "}
            <Link to="/Login" className="text-main font-bold hover:underline">
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

