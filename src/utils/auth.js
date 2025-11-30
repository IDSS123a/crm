// src/utils/auth.js

// Ensure all required functions are exported
export const login = async (credentials) => {
  // Mock login function
  return { token: 'mock-jwt-token', user: { id: 1, name: 'John Doe' } };
};

export const logout = () => {
  // Clear user session
  localStorage.removeItem('authToken');
  localStorage.removeItem('idss_user');
};

export const isAuthenticated = () => {
  const token = localStorage.getItem('authToken');
  return !!token;
};

// Ensure isValidToken exists
export const isValidToken = () => {
  const token = localStorage.getItem('authToken');
  return !!token;
};
