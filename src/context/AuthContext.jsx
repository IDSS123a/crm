import React, { createContext, useContext, useState } from 'react';
import { login, logout, isAuthenticated } from '../utils/auth';
import { apiLogin, apiLogout } from '../utils/api';

// Create AuthContext
const AuthContext = createContext();

// Default export: AuthProvider
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(isAuthenticated() ? { name: 'John Doe' } : null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleLogin = async (credentials) => {
    try {
      setIsLoading(true);
      // ISPRAVAK: Proslijedite cijeli 'credentials' objekt
      const data = await apiLogin(credentials); 
      setUser(data.user);
      localStorage.setItem('idss_user', JSON.stringify(data.user));
      localStorage.setItem('idss_token', data.token);
      logUserActivity('Login', `User logged in: ${data.user.email}`);
      return data;
    } catch (error) {
      console.error('Login failed:', error);
      setError(error.message);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    await apiLogout();
    logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login: handleLogin, logout: handleLogout, isLoading, error }}>
      {children}
    </AuthContext.Provider>
  );
};

// Named export: useAuth hook
const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthProvider;
export { useAuth };
