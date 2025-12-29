import React, { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export let AuthContext = createContext();

export default function AuthContextProvider({ children }) {
  let [token, setToken] = useState(null);

  useEffect(() => {
    let TokenStorage = localStorage.getItem("token");
    if (TokenStorage) {
      setToken(TokenStorage);
    }
  }, []);

  const clearUserData = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userProfileImage");
    setToken(null);
    window.location.href = "/#/Login";
  };

  return (
    <AuthContext.Provider value={{ token, setToken, clearUserData }}>
      {children}
    </AuthContext.Provider>
  );
}
