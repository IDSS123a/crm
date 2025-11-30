import React, { createContext, useState, useEffect, useContext } from 'react';
import { apiLogin, apiLogout } from '../utils/api';
import { isValidToken } from '../utils/auth';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('idss_auth_token');
    const userData = localStorage.getItem('idss_user_data');

    if (token && userData && isValidToken(token)) {
      try {
        setUser(JSON.parse(userData));
        setIsAuthenticated(true);
      } catch (error) {
        console.error("Failed to parse user data from localStorage", error);
        // Clear invalid data
        localStorage.removeItem('idss_auth_token');
        localStorage.removeItem('idss_user_data');
      }
    }
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    console.log('AuthContext: login function called with:', credentials);
    if (!credentials || !credentials.email || !credentials.password) {
        console.error("AuthContext: Invalid credentials passed to login function.");
        throw new Error("Email and password are required.");
    }
    try {
      // THIS IS THE FIX: Pass the credentials object directly to apiLogin.
      const { user, token } = await apiLogin(credentials);
      
      localStorage.setItem('idss_auth_token', token);
      localStorage.setItem('idss_user_data', JSON.stringify(user));
      setUser(user);
      setIsAuthenticated(true);
      console.log('AuthContext: Login successful.');
    } catch (error) {
      console.error('AuthContext: Login failed.', error);
      throw error;
    }
  };

  const logout = () => {
    apiLogout();
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('idss_auth_token');
    localStorage.removeItem('idss_user_data');
  };

  const value = {
    user,
    isAuthenticated,
    loading,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Export AuthProvider as default and useAuth as a named export
export default AuthProvider;
export { useAuth };
