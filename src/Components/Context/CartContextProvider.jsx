import React, { createContext, useState, useEffect, useCallback } from "react";
import toast from "react-hot-toast";

export const CartContext = createContext();

export default function CartContextProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  const [numCartItems, setNumCartItems] = useState(0);

  // Sync numCartItems and localStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
    const total = cartItems.reduce((acc, item) => acc + (item.count || 1), 0);
    setNumCartItems(total);
  }, [cartItems]);

  const getUserCart = useCallback(() => {
    // Mocking the structure expected by components
    const totalAmount = cartItems.reduce((acc, item) => {
      const price = item.product?.price || 0;
      return acc + (price * item.count);
    }, 0);

    return {
      data: {
        data: {
          products: cartItems,
          totalCartPrice: totalAmount,
          _id: 'local_cart'
        },
        numOfCartItems: numCartItems
      },
      isLoading: false,
      isError: false,
      refetch: () => { }
    };
  }, [cartItems, numCartItems]);

  const addUserCart = useCallback(async (productOrId) => {
    // In many places we pass ID, but for local storage we need the full product 
    // to show it in the cart page later without complex lookups.
    // However, for now, let's just mock the response structure.

    setCartItems((prev) => {
      const product = typeof productOrId === 'object' ? productOrId : { _id: productOrId };
      const id = product._id || product.id;

      const existing = prev.find(item => (item.product?._id || item.product?.id) === id);
      if (existing) {
        return prev.map(item =>
          (item.product?._id || item.product?.id) === id
            ? { ...item, count: (item.count || 0) + 1 }
            : item
        );
      }
      return [...prev, { product, count: 1 }];
    });

    // Return a structure similar to Axios response
    return {
      data: {
        status: "success",
        message: "Product added successfully to your cart",
        numOfCartItems: numCartItems + 1
      }
    };
  }, [numCartItems]);

  const deleteUserCart = useCallback(async (id) => {
    setCartItems((prev) => prev.filter(item => (item.product?._id || item.product?.id) !== id));
    return { data: { status: "success" } };
  }, []);

  const clearUserCart = useCallback(async () => {
    setCartItems([]);
    return { data: { status: "success" } };
  }, []);

  const updateUserCart = useCallback(async (id, count) => {
    setCartItems((prev) => prev.map(item =>
      (item.product?._id || item.product?.id) === id
        ? { ...item, count: Math.max(1, count) }
        : item
    ));
    return { data: { status: "success" } };
  }, []);

  const value = {
    getUserCart,
    numsCartItems: numCartItems, // Note: your existing code uses numsCartItems (plural s) in some places
    numCartItems,
    setNumCartItems,
    addUserCart,
    deleteUserCart,
    clearUserCart,
    updateUserCart,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}
