import React, { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';

export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token');
  const location = useLocation();
  const [isValidating, setIsValidating] = useState(!!token);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    if (!token) {
      setIsValidating(false);
      return;
    }

    const API_BASE = import.meta.env.VITE_API_BASE_URL || '';

    fetch(`${API_BASE}/api/auth/session`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((response) => {
        if (!response.ok) throw new Error('Session expired');
        setIsAuthenticated(true);
      })
      .catch(() => {
        localStorage.removeItem('token');
        localStorage.removeItem('userPersona');
        localStorage.removeItem('membershipPlan');
        setIsAuthenticated(false);
      })
      .finally(() => setIsValidating(false));
  }, [token]);

  // No token → go to auth
  if (!token) {
    return <Navigate to="/auth?mode=login" state={{ from: location }} replace />;
  }

  // Still checking with backend
  if (isValidating) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-slate-400 text-sm">Checking session...</div>
      </div>
    );
  }

  // Token invalid
  if (!isAuthenticated) {
    return <Navigate to="/auth?mode=login" state={{ from: location }} replace />;
  }

  return children;
}