import React, { useState, createContext, useContext } from "react";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [authUser, setAuthUser] = useState(() => {
    const initialAuthUser = localStorage.getItem("users");
    if (!initialAuthUser || initialAuthUser === "undefined" || initialAuthUser === "null") {
      return null;
    }

    try {
      return JSON.parse(initialAuthUser);
    } catch (err) {
      console.error("Invalid users value in localStorage:", err);
      localStorage.removeItem("users");
      return null;
    }
  });

  return (
    // Ensure the value is passed correctly as an array
    <AuthContext.Provider value={[authUser, setAuthUser]}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook with a safety check
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
