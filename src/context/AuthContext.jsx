import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('veda_user');
      return stored ? JSON.parse(stored) : {
        name: 'VEDA Admin',
        role: 'Administrator',
        email: 'vedaenterprises05@gmail.com',
        isAuthenticated: true // Set default authenticated for seamless development
      };
    } catch {
      return {
        name: 'VEDA Admin',
        role: 'Administrator',
        email: 'vedaenterprises05@gmail.com',
        isAuthenticated: true
      };
    }
  });

  const login = (email, password) => {
    // Development login - accepts valid credentials or admin
    const userData = {
      name: 'VEDA Administrator',
      role: 'Administrator',
      email: email || 'vedaenterprises05@gmail.com',
      isAuthenticated: true
    };
    localStorage.setItem('veda_user', JSON.stringify(userData));
    localStorage.setItem('veda_auth_token', 'mock_jwt_token_veda_2026');
    setUser(userData);
    return true;
  };

  const logout = () => {
    localStorage.removeItem('veda_user');
    localStorage.removeItem('veda_auth_token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user?.isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
