import React, { createContext, useEffect, useState } from "react";
import API from "../services/api.js";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const refreshToken = async () => {
      try {
        const { data } = await API.post("/auth/refresh-token");
        localStorage.setItem("authToken", data.accessToken);
      } catch (err) {
        console.error("❌ Refresh Failed:", err);
      }
    };

    refreshToken(); // Call refresh when app loads
  }, []);

  return <AuthContext.Provider value={{ user, setUser }}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
