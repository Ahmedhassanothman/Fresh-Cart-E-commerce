import { Link } from "react-router-dom";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 text-white mt-20 overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-main rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-400 rounded-full blur-3xl"></div>
      </div>

      <div className="relative container mx-auto w-11/12 lg:w-10/12 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

          {/* About Section */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-main to-green-400 bg-clip-text text-transparent">
              FreshCart
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your trusted online shopping destination. Fresh products, amazing deals, and fast delivery to your doorstep.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-main rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-main/50 group">
                <i className="fa-brands fa-facebook-f text-gray-400 group-hover:text-white transition-colors"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-main rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-main/50 group">
                <i className="fa-brands fa-twitter text-gray-400 group-hover:text-white transition-colors"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-main rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-main/50 group">
                <i className="fa-brands fa-instagram text-gray-400 group-hover:text-white transition-colors"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-main rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-main/50 group">
                <i className="fa-brands fa-linkedin-in text-gray-400 group-hover:text-white transition-colors"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-white mb-4 relative inline-block">
              Quick Links
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-main"></span>
            </h4>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-gray-400 hover:text-main transition-colors duration-300 flex items-center gap-2 group">
                  <i className="fa-solid fa-chevron-right text-xs group-hover:translate-x-1 transition-transform"></i>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/product" className="text-gray-400 hover:text-main transition-colors duration-300 flex items-center gap-2 group">
                  <i className="fa-solid fa-chevron-right text-xs group-hover:translate-x-1 transition-transform"></i>
                  Products
                </Link>
              </li>
              <li>
                <Link to="/category" className="text-gray-400 hover:text-main transition-colors duration-300 flex items-center gap-2 group">
                  <i className="fa-solid fa-chevron-right text-xs group-hover:translate-x-1 transition-transform"></i>
                  Categories
                </Link>
              </li>
              <li>
                <Link to="/brands" className="text-gray-400 hover:text-main transition-colors duration-300 flex items-center gap-2 group">
                  <i className="fa-solid fa-chevron-right text-xs group-hover:translate-x-1 transition-transform"></i>
                  Brands
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-white mb-4 relative inline-block">
              Customer Service
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-main"></span>
            </h4>
            <ul className="space-y-3">
              <li>
                <Link to="/cart" className="text-gray-400 hover:text-main transition-colors duration-300 flex items-center gap-2 group">
                  <i className="fa-solid fa-chevron-right text-xs group-hover:translate-x-1 transition-transform"></i>
                  Shopping Cart
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="text-gray-400 hover:text-main transition-colors duration-300 flex items-center gap-2 group">
                  <i className="fa-solid fa-chevron-right text-xs group-hover:translate-x-1 transition-transform"></i>
                  Wishlist
                </Link>
              </li>
              <li>
                <Link to="/allorders" className="text-gray-400 hover:text-main transition-colors duration-300 flex items-center gap-2 group">
                  <i className="fa-solid fa-chevron-right text-xs group-hover:translate-x-1 transition-transform"></i>
                  My Orders
                </Link>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-main transition-colors duration-300 flex items-center gap-2 group">
                  <i className="fa-solid fa-chevron-right text-xs group-hover:translate-x-1 transition-transform"></i>
                  Help & Support
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-white mb-4 relative inline-block">
              Newsletter
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-main"></span>
            </h4>
            <p className="text-gray-400 text-sm">
              Subscribe to get special offers and updates!
            </p>
            <div className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-main focus:ring-2 focus:ring-main/20 transition-all"
              />
              <button className="w-full bg-main hover:bg-green-600 text-white py-3 rounded-lg font-semibold transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg hover:shadow-main/30 flex items-center justify-center gap-2">
                <i className="fa-solid fa-paper-plane"></i>
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Copyright */}
            <div className="text-center md:text-left">
              <p className="text-gray-400 text-sm">
                © {currentYear} <span className="text-main font-semibold">FreshCart</span>. All rights reserved.
              </p>
            </div>

            {/* Payment Methods */}
            <div className="flex items-center gap-4">
              <span className="text-gray-500 text-xs font-medium">We Accept:</span>
              <div className="flex items-center gap-3">
                <div className="w-12 h-8 bg-white rounded flex items-center justify-center p-1 hover:scale-110 transition-transform">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Mastercard-logo.png" alt="Mastercard" className="w-full h-full object-contain" />
                </div>
                <div className="w-12 h-8 bg-white rounded flex items-center justify-center p-1 hover:scale-110 transition-transform">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="w-full h-full object-contain" />
                </div>
                <div className="w-12 h-8 bg-white rounded flex items-center justify-center hover:scale-110 transition-transform">
                  <i className="fa-brands fa-cc-visa text-2xl text-blue-600"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Accent Line */}
      <div className="h-1 bg-gradient-to-r from-main via-green-400 to-main"></div>
    </footer>
  );
}
