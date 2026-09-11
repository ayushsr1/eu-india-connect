import React, { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';

/**
 * ProtectedRoute Component
 * Guards routes that require active authentication (JWT token in localStorage).
 * If unauthenticated, redirects to the /auth page while preserving the intended destination.
 */
export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token');
  const location = useLocation();
  const [isValidating, setIsValidating] = useState(Boolean(token));
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    if (!token) {
      return;
    }

    const API_BASE = import.meta.env.VITE_API_BASE_URL || '';

    fetch(`${API_BASE}/api/auth/session`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then((response) => {
        if (!response.ok) throw new Error('Session expired');
        setIsAuthenticated(true);
      })
      .catch(() => {
        localStorage.removeItem('token');
        localStorage.removeItem('userPersona');
        localStorage.removeItem('membershipPlan');
      })
      .finally(() => setIsValidating(false));
  }, [token]);

  if (!token) {
    return <Navigate to="/auth" state={{ from: location }} replace />;
  }

  if (isValidating) {
    return null;
  }

  if (!isAuthenticated) {
    return <Navigate to="/auth?mode=login" state={{ from: location }} replace />;
  }

  return children;
}
