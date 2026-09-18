import { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';

export default function ProtectedRoute({ children }) {
  const location = useLocation();

  // 'checking' → still reading localStorage / validating with backend
  // 'authenticated' → good to show children
  // 'unauthenticated' → redirect to login
  const [authState, setAuthState] = useState('checking');

  const validate = () => {
    // Always read localStorage fresh — never rely on a closure value captured
    // at render time, because the back-button can remount with a stale closure.
    const token = localStorage.getItem('token');

    if (!token) {
      setAuthState('unauthenticated');
      return;
    }

    const API_BASE = import.meta.env.VITE_API_BASE_URL || '';

    setAuthState('checking');

    fetch(`${API_BASE}/api/auth/session`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error('Session expired');
        setAuthState('authenticated');
      })
      .catch(() => {
        // Token is invalid / expired — clean up and redirect
        localStorage.removeItem('token');
        localStorage.removeItem('userPersona');
        localStorage.removeItem('membershipPlan');
        setAuthState('unauthenticated');
      });
  };

  useEffect(() => {
    // Run on mount (covers the back-button case)
    validate();

    // Re-check when the tab regains focus (user tabs back in after logging out elsewhere)
    window.addEventListener('focus', validate);

    // React to localStorage changes from other tabs (logout in tab A → locks tab B instantly)
    const onStorage = (e) => {
      if (e.key === 'token') validate();
    };
    window.addEventListener('storage', onStorage);

    return () => {
      window.removeEventListener('focus', validate);
      window.removeEventListener('storage', onStorage);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]); // re-validate whenever the protected path changes too

  if (authState === 'checking') {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-slate-400 text-sm animate-pulse">Checking session…</div>
      </div>
    );
  }

  if (authState === 'unauthenticated') {
    return <Navigate to="/auth?mode=login" state={{ from: location }} replace />;
  }

  return children;
}