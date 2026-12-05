// src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  const logout = () => {
    setToken(null);
    setUser(null);
    sessionStorage.removeItem('authToken');
    sessionStorage.removeItem('authUser');
    sessionStorage.removeItem('authExpiry');
  };

  useEffect(() => {
    try {
      const storedToken = sessionStorage.getItem('authToken');
      const storedUser = sessionStorage.getItem('authUser');
      const tokenExpiry = sessionStorage.getItem('authExpiry');

      if (storedToken && storedUser && tokenExpiry) {
        if (Date.now() > Number(tokenExpiry)) {
          logout();
        } else {
          setToken(storedToken);
          setUser(JSON.parse(storedUser));
        }
      }
    } catch (err) {
      console.error('Failed to restore auth session:', err);
      logout();
    } finally {
      setLoading(false);
    }
  }, []);

  const login = (userData, jwtToken, expiresInMinutes = 60) => {
    const expiryTime = Date.now() + expiresInMinutes * 60 * 1000;
    setToken(jwtToken);
    setUser(userData);
    sessionStorage.setItem('authToken', jwtToken);
    sessionStorage.setItem('authUser', JSON.stringify(userData));
    sessionStorage.setItem('authExpiry', expiryTime.toString());
  };

  const register = (userData, jwtToken) => {
    login(userData, jwtToken);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: Boolean(token),
        login,
        logout,
        register,
        loading,
      }}
    >
      {!loading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    return {
      user: null,
      token: null,
      isAuthenticated: false,
      login: () => {},
      logout: () => {},
      register: () => {},
      loading: false,
    };
  }
  return context;
}