import React, { useContext, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import logoImg from '../../assets/images/freshcart-logo.svg';
import { AuthContext } from '../Context/AuthContextProvider';
import { jwtDecode } from 'jwt-decode';
import { CartContext } from '../Context/CartContextProvider';
import { ThemeContext } from '../Context/ThemeContextProvider';

export default function Navbar() {
  const { numsCartItems } = useContext(CartContext);
  const { token, setToken } = useContext(AuthContext);
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const logOut = () => {
    localStorage.removeItem('token');
    setToken(null);
    navigate('/Login');
  };

  let userName = '';
  if (token) {
    try {
      const decoded = jwtDecode(token);
      userName = localStorage.getItem('userName') || decoded.name || 'User';
    } catch (error) {
      console.error('Invalid token:', error);
    }
  }

  return (
    <nav className="bg-white/80 dark:bg-gray-900/90 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 shadow-sm fixed z-50 w-full top-0 left-0 transition-all duration-300">
      <div className="max-w-screen-xl flex items-center justify-between mx-auto p-4">

        {/* Logo and Nav Links */}
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center space-x-3 shrink-0">
            <img src={logoImg} className="h-8 dark:brightness-0 dark:invert transition-all" alt="FreshCart Logo" />
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex items-center space-x-1 font-medium">
            {token && (
              <>
                <li><NavLink to="/" className={({ isActive }) => `py-2 px-3 rounded-lg transition-colors ${isActive ? 'text-main bg-main/5' : 'text-gray-600 dark:text-gray-300 hover:text-main'}`}>Home</NavLink></li>
                <li><NavLink to="/product" className={({ isActive }) => `py-2 px-3 rounded-lg transition-colors ${isActive ? 'text-main bg-main/5' : 'text-gray-600 dark:text-gray-300 hover:text-main'}`}>Products</NavLink></li>
                <li><NavLink to="/wishlist" className={({ isActive }) => `py-2 px-3 rounded-lg transition-colors ${isActive ? 'text-main bg-main/5' : 'text-gray-600 dark:text-gray-300 hover:text-main'}`}>Wishlist</NavLink></li>
                <li><NavLink to="/allorders" className={({ isActive }) => `py-2 px-3 rounded-lg transition-colors ${isActive ? 'text-main bg-main/5' : 'text-gray-600 dark:text-gray-300 hover:text-main'}`}>All Orders</NavLink></li>
              </>
            )}
          </ul>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-4">

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 w-10 h-10 flex items-center justify-center rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-yellow-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300 border border-transparent hover:border-gray-200 dark:hover:border-gray-700"
            title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDarkMode ? (
              <i className="fa-solid fa-sun text-lg"></i>
            ) : (
              <i className="fa-solid fa-moon text-lg"></i>
            )}
          </button>

          {/* Mobile Cart Icon */}
          {token && (
            <Link to="/cart" className="md:hidden relative p-2 text-green-600 dark:text-green-500 hover:text-green-700 transition-colors">
              <i className="fa-solid fa-shopping-cart text-xl"></i>
              {numsCartItems > 0 && (
                <span className="absolute top-0 right-0 bg-red-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-md animate-bounce">
                  {numsCartItems}
                </span>
              )}
            </Link>
          )}

          {/* Desktop Auth/Cart */}
          <div className="hidden md:flex items-center gap-4">
            {token ? (
              <div className="flex items-center gap-4">
                <Link to="/cart" className="relative p-2 text-green-600 dark:text-green-500 hover:text-green-700 transition-colors group">
                  <i className="fa-solid fa-shopping-cart text-xl group-hover:scale-110 transition-transform"></i>
                  {numsCartItems > 0 && (
                    <span className="absolute top-0 right-0 bg-red-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-md animate-bounce">
                      {numsCartItems}
                    </span>
                  )}
                </Link>
                <div className="h-6 w-px bg-gray-200 dark:bg-gray-700 mx-1"></div>
                <Link to="/profile" className="flex items-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-800 py-2 px-3 rounded-xl transition-all cursor-pointer group border border-transparent hover:border-gray-200 dark:hover:border-gray-700" title="My Profile">
                  <div className="w-8 h-8 rounded-full bg-main/10 text-main flex items-center justify-center group-hover:bg-main group-hover:text-white transition-colors">
                    <i className="fa-regular fa-user text-sm"></i>
                  </div>
                  <span className="text-sm font-bold text-gray-700 dark:text-white max-w-[100px] truncate group-hover:text-main transition-colors">{userName}</span>
                </Link>
                <button
                  onClick={logOut}
                  className="bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 w-10 h-10 flex items-center justify-center rounded-xl hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/30 dark:hover:text-red-400 transition-all border border-transparent hover:border-red-200 dark:hover:border-red-800"
                  title="Logout"
                >
                  <i className="fa-solid fa-right-from-bracket"></i>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <NavLink to="/Login" className="px-4 py-2 rounded-xl text-sm font-semibold text-gray-600 dark:text-gray-300 hover:text-main transition-colors">Login</NavLink>
                <NavLink to="/register" className="bg-main text-white px-5 py-2 rounded-xl text-sm font-bold shadow-lg shadow-main/20 hover:scale-105 transition-all">Sign Up</NavLink>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="lg:hidden p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
          >
            <i className={`fa-solid ${isMobileMenuOpen ? 'fa-xmark' : 'fa-bars'} text-xl`}></i>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-t border-gray-100 dark:border-gray-800 absolute top-full left-0 w-full shadow-xl animate-slide-down">
          <ul className="flex flex-col p-4 space-y-1">
            {token ? (
              <>
                <li><NavLink to="/" onClick={toggleMobileMenu} className="block py-3 px-4 rounded-xl hover:bg-main/5 hover:text-main">Home</NavLink></li>
                <li><NavLink to="/product" onClick={toggleMobileMenu} className="block py-3 px-4 rounded-xl hover:bg-main/5 hover:text-main">Products</NavLink></li>
                <li><NavLink to="/wishlist" onClick={toggleMobileMenu} className="block py-3 px-4 rounded-xl hover:bg-main/5 hover:text-main">Wishlist</NavLink></li>
                <li><NavLink to="/allorders" onClick={toggleMobileMenu} className="block py-3 px-4 rounded-xl hover:bg-main/5 hover:text-main">All Orders</NavLink></li>
                <li><NavLink to="/profile" onClick={toggleMobileMenu} className="block py-3 px-4 rounded-xl hover:bg-main/5 hover:text-main flex items-center gap-2"><i className="fa-regular fa-id-card"></i> My Profile</NavLink></li>
                <li className="pt-2 border-t mt-2 dark:border-gray-800">
                  <button onClick={logOut} className="w-full text-left py-3 px-4 text-red-500 font-semibold hover:bg-red-50 dark:hover:bg-red-900/10 rounded-xl">Logout</button>
                </li>
              </>
            ) : (
              <>
                <li><NavLink to="/Login" onClick={toggleMobileMenu} className="block py-3 px-4 rounded-xl hover:bg-main/5">Login</NavLink></li>
                <li><NavLink to="/register" onClick={toggleMobileMenu} className="block py-3 px-4 bg-main text-white rounded-xl text-center font-bold">Register</NavLink></li>
              </>
            )}
          </ul>
        </div>
      )}
    </nav>
  );
}

