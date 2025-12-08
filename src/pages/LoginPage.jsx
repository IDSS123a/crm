import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import ErrorBoundary from '../components/ErrorBoundary';

export default function LoginPage() {
  const { login, error: authError } = useAuth();
  const [email, setEmail] = useState('admin@idss.com');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      await login({ email, password });
    } catch (err) {
      setError(err.message || 'Login failed. Using mock credentials.');
      console.error('Login submission error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ErrorBoundary>
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-blue-50 to-blue-100">
        <form 
          onSubmit={handleSubmit} 
          className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md"
        >
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-800 text-center">IDSS CRM</h1>
            <p className="text-gray-600 text-center text-sm mt-2">Enrollment Campaign Management</p>
          </div>

          {(error || authError) && (
            <div className="mb-4 p-3 bg-yellow-100 text-yellow-800 rounded-lg text-sm border border-yellow-300">
              <strong>Note:</strong> {error || authError}
            </div>
          )}

          <div className="mb-4">
            <label className="block text-gray-700 font-semibold mb-2">Email Address</label>
            <input 
              type="email"
              className="border border-gray-300 p-3 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="admin@idss.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 font-semibold mb-2">Password</label>
            <input 
              type="password"
              className="border border-gray-300 p-3 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={loading}
            />
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white w-full p-3 rounded-lg font-semibold transition"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>

          <p className="text-gray-600 text-center text-xs mt-6">
            <strong>Demo:</strong> admin@idss.com / password123
          </p>
        </form>
      </div>
    </ErrorBoundary>
  );
}
