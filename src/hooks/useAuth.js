
import React, { createContext, useContext, useState, useMemo } from 'react';

// Kreiramo AuthContext
const AuthContext = createContext(null);

// Kreiramo AuthProvider komponentu
export const AuthProvider = ({ children }) => {
  // Koristimo useState za praćenje korisnika, inicijalno provjeravamo localStorage
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem('authToken');
    return token ? { token } : null;
  });

  // Mock login funkcija
  const login = async (email, password) => {
    // U stvarnoj aplikaciji, ovdje bi bio API poziv
    if (email === 'admin@idss.ba' && password === 'password123') {
      const mockToken = 'fake-jwt-token';
      localStorage.setItem('authToken', mockToken);
      setUser({ token: mockToken });
      return true;
    }
    return false;
  };

  // Logout funkcija
  const logout = () => {
    localStorage.removeItem('authToken');
    setUser(null);
  };

  // useMemo osigurava da se 'value' objekt ne kreira ponovno pri svakom renderu
  const value = useMemo(
    () => ({
      user,
      login,
      logout,
    }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Kreiramo custom hook 'useAuth' za lakše korištenje konteksa
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
