import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';

import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Layout from './components/Layout';

import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import Campaigns from './pages/Campaigns';
import Leads from './pages/Leads';
import LeadsPage from './pages/LeadsPage';
import Settings from './pages/Settings';
import ProtectedRoute from './components/ProtectedRoute';
import NotFound from './pages/NotFound';
import ErrorBoundary from './components/ErrorBoundary';

function App() {
  const [currentPage, setCurrentPage] = useState('');

  const handleNavigate = (pageId) => {
    setCurrentPage(pageId); // Update current page state
  };

  return (
    <AuthProvider>
      <Router>
        <ErrorBoundary>
          <div className="flex">
            <Sidebar currentPage={currentPage} onNavigate={handleNavigate} />
            <div className="flex-1">
              <Header />

              {/* GLOBAL LAYOUT ONLY ONCE */}
              <Layout>
                <Routes>
                  {/* Public Route */}
                  <Route path="/login" element={<LoginPage />} />
                  {/* Protected Routes */}
                  <Route path="/*" element={
                    <ProtectedRoute>
                      {/* NO MORE LAYOUT HERE! */}
                      <Routes>
                        <Route path="dashboard" element={<Dashboard />} />
                        <Route path="analytics" element={<Analytics />} />
                        <Route path="campaigns" element={<Campaigns />} />
                        <Route path="leads" element={<Leads />} />
                        <Route path="leads/:id" element={<LeadsPage />} />
                        <Route path="settings" element={<Settings />} />
                        <Route index element={<Navigate to="/dashboard" replace />} />
                      </Routes>
                    </ProtectedRoute>
                  } />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Layout>
            </div>
          </div>
        </ErrorBoundary>
      </Router>
    </AuthProvider>
  );
}

export default App;