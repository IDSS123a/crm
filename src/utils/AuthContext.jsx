import React, { createContext, useState, useContext } from 'react';
import { isAuthenticated, login, logout } from './auth'; // Correct import from auth.js

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(isAuthenticated() ? { name: 'John Doe' } : null);

  const handleLogin = async (credentials) => {
    const { token, user } = await login(credentials);
    localStorage.setItem('authToken', token);
    setUser(user);
  };

  const handleLogout = () => {
    logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login: handleLogin, logout: handleLogout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
