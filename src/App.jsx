import React, { lazy, Suspense } from "react";
import { createHashRouter, RouterProvider } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { Online, Offline } from "react-detect-offline";

// Layout & Contexts
import Layout from "./Components/Layout/Layout";
import AuthContextProvider from "./Components/Context/AuthContextProvider";
import CartContextProvider from "./Components/Context/CartContextProvider";
import WishListContextProvider from "./Components/Context/WishListContextProvider";
import ThemeContextProvider from "./Components/Context/ThemeContextProvider";
import ProtectedRouting from "./Components/ProtectedRouting/ProtectedRouting";

// Lazy Loaded Pages
const Home = lazy(() => import("./Components/Home/Home"));
const Product = lazy(() => import("./Components/Product/Product"));
const Wishlist = lazy(() => import("./Components/Wishlist/Wishlist"));
const Cart = lazy(() => import("./Components/Cart/Cart"));
const Brands = lazy(() => import("./Components/Brands/Brands"));
const Category = lazy(() => import("./Components/Category/Category"));
const ProductDetails = lazy(() => import("./Components/ProductDetails/ProductDetails"));
const AllOrders = lazy(() => import("./Components/AllOrders/AllOrders"));
const ShippingDetails = lazy(() => import("./Components/ShippingDetails/ShippingDetails"));
const Login = lazy(() => import("./Components/Login/Login"));
const Signup = lazy(() => import("./Components/Signup/Signup"));
const ForgetPassword = lazy(() => import("./Components/ForgetPassword/ForgetPassword"));
const UpdatePassword = lazy(() => import("./Components/UpdatePassword/UpdatePassword"));
const Notfound = lazy(() => import("./Components/Notfound/Notfound"));

import img from './assets/images/error.svg';

// Routes and Client are defined below with ScrollToTop integrated


import ScrollToTop from "./Components/ScrollToTop/ScrollToTop";

const client = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      retryDelay: 1000,
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000,
      gcTime: 10 * 60 * 1000,
    },
  },
});

const routes = createHashRouter([
  {
    path: "",
    element: (
      <>
        <ScrollToTop />
        <Layout />
      </>
    ),
    children: [
      {
        index: true,
        element: (
          <ProtectedRouting>
            <Home />
          </ProtectedRouting>
        ),
      },
      {
        path: "product",
        element: (
          <ProtectedRouting>
            <Product />
          </ProtectedRouting>
        ),
      },
      {
        path: "wishlist",
        element: (
          <ProtectedRouting>
            <Wishlist />
          </ProtectedRouting>
        ),
      },
      {
        path: "brands",
        element: (
          <ProtectedRouting>
            <Brands />
          </ProtectedRouting>
        ),
      },
      {
        path: "cart",
        element: (
          <ProtectedRouting>
            <Cart />
          </ProtectedRouting>
        ),
      },
      {
        path: "shippingDetails/:id",
        element: (
          <ProtectedRouting>
            <ShippingDetails />
          </ProtectedRouting>
        ),
      },
      {
        path: "category",
        element: (
          <ProtectedRouting>
            <Category />
          </ProtectedRouting>
        ),
      },
      {
        path: "allorders",
        element: (
          <ProtectedRouting>
            <AllOrders />
          </ProtectedRouting>
        ),
      },
      {
        path: "productDetails/:id",
        element: (
          <ProtectedRouting>
            <ProductDetails />
          </ProtectedRouting>
        ),
      },
      { path: "Login", element: <Login /> },
      { path: "register", element: <Signup /> },
      { path: "forgetPassword", element: <ForgetPassword /> },
      { path: "updatePassword", element: <UpdatePassword /> },
      { path: "*", element: <Notfound /> },
    ],
  },
]);

const PageLoader = () => (
  <div className="bg-white dark:bg-slate-900 flex justify-center items-center h-screen transition-colors duration-300">
    <div className="relative w-16 h-16">
      <div className="w-full h-full border-4 border-transparent border-t-main border-b-main rounded-full animate-spin"></div>
      <div className="absolute top-0 left-0 w-full h-full border-4 border-transparent border-l-main border-r-main rounded-full animate-spin-reverse"></div>
    </div>
  </div>
);

export default function App() {
  return (
    <ThemeContextProvider>
      <QueryClientProvider client={client}>
        <AuthContextProvider>
          <CartContextProvider>
            <WishListContextProvider>
              <Suspense fallback={<PageLoader />}>
                <RouterProvider router={routes} />
              </Suspense>
            </WishListContextProvider>
          </CartContextProvider>
        </AuthContextProvider>
        <ReactQueryDevtools position="bottom-right" />
      </QueryClientProvider>

      <Offline>
        <div className="fixed bottom-4 left-4 z-[100] animate-bounce">
          <div className="bg-red-600 text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-red-500/50 backdrop-blur-sm">
            <i className="fa-solid fa-cloud-slash text-xl"></i>
            <div className="flex flex-col">
              <span className="font-bold text-sm">You're Offline</span>
              <span className="text-[10px] opacity-80">Check your connection</span>
            </div>
          </div>
        </div>
      </Offline>
    </ThemeContextProvider>
  );
}