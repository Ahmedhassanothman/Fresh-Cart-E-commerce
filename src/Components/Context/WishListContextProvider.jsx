import React, { createContext, useState, useEffect, useCallback } from "react";
import toast from "react-hot-toast";

export const WishlistContext = createContext();

export default function WishlistContextProvider({ children }) {
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem("wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  // Sync with localStorage whenever wishlist changes
  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  // Mocking the query look and feel for getUserWishlist
  const getUserWishlist = useCallback(() => {
    return {
      data: { data: wishlist },
      isLoading: false,
      isError: false,
      refetch: () => { }, // No-op for local storage
    };
  }, [wishlist]);

  const addUserWishlist = useCallback(async (productOrId) => {
    try {
      // If we only get an ID, we might have a problem displaying the Wishlist page items 
      // with full details if we don't store the full object.
      // But for now, let's assume components might pass the product object or we handle IDs.

      // Checking if it's an object or just ID
      const product = typeof productOrId === 'object' ? productOrId : { _id: productOrId };
      const id = product._id || product.id;

      setWishlist((prev) => {
        if (prev.find(item => (item._id || item.id) === id)) return prev;
        return [...prev, product];
      });

      // No toast here as per user request to be silent
    } catch (err) {
      console.error("Local Wishlist Error:", err);
    }
  }, []);

  const deleteUserWishlist = useCallback(async (id) => {
    try {
      setWishlist((prev) => prev.filter(item => (item._id || item.id) !== id));
      // No toast here as per user request to be silent
    } catch (err) {
      console.error("Local Wishlist Error:", err);
    }
  }, []);

  const value = {
    getUserWishlist,
    addUserWishlist,
    deleteUserWishlist,
    wishlist // Expose raw wishlist if needed
  };

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}
