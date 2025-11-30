
import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    // Prikazujemo poruku o učitavanju dok se provjerava status prijave
    return <div className="flex items-center justify-center min-h-screen">Loading authentication...</div>;
  }

  if (!user) {
    // Ako korisnik NIJE prijavljen (user je null), preusmjeri ga na /login
    // state={{ from: location }} pamti trenutnu stranicu kako bismo se vratili na nju nakon prijave
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Ako je korisnik prijavljen, prikaži komponentu koju je zatražio (npr. Dashboard)
  return children;
};

export default ProtectedRoute;
