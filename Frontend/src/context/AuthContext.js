import React, { createContext, useState, useEffect } from "react";

// Create a context that will hold authentication info for the app.
// Components can subscribe to this context to read current auth state
// and call login/logout helpers. This keeps auth logic centralized.
export const AuthContext = createContext({
  user: null,
  token: null,
  isAuthenticated: false,
  login: () => {},
  logout: () => {},
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  // On mount, read persisted auth data (token + optional user) from localStorage
  // so the app automatically restores auth state after a refresh.
  useEffect(() => {
    const persistedToken = localStorage.getItem("auth_token");
    const persistedUser = localStorage.getItem("auth_user");

    if (persistedToken) {
      setToken(persistedToken);
      if (persistedUser) {
        try {
          setUser(JSON.parse(persistedUser));
        } catch (e) {
          // If parsing fails, drop the stored user but keep token
          console.warn("Failed to parse persisted user", e);
          setUser(null);
        }
      }
    }
  }, []);

  const login = ({ token: newToken, user: newUser = null }) => {
    // Persist token and optional user to keep auth after refresh
    localStorage.setItem("auth_token", newToken);
    if (newUser) {
      localStorage.setItem("auth_user", JSON.stringify(newUser));
    }

    setToken(newToken);
    setUser(newUser);
  };

  const logout = () => {
    // Clear persisted auth state and reset in-memory state
    localStorage.removeItem("auth_token");
    localStorage.removeItem("auth_user");
    setToken(null);
    setUser(null);
  };

  const value = {
    user,
    token,
    isAuthenticated: !!token,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthContext;
