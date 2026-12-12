import { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { clearToken, getToken } from '../../utils/api';

export default function ProtectedRoute({ children }) {
  const location = useLocation();

  // 'checking' → still reading localStorage / validating with backend
  // 'authenticated' → good to show children
  // 'unauthenticated' → redirect to login
  const [authState, setAuthState] = useState(() => getToken() ? 'checking' : 'unauthenticated');

  useEffect(() => {
    let active = true;
    const validate = async () => {
      await Promise.resolve();
      if (!active) return;

      // Always read localStorage fresh — never rely on a closure value captured
      // at render time, because the back-button can remount with a stale closure.
      const token = getToken();
      if (!token) {
        setAuthState('unauthenticated');
        return;
      }

      const API_BASE = import.meta.env.VITE_API_BASE_URL || '';
      setAuthState('checking');

      try {
        const response = await fetch(`${API_BASE}/api/auth/session`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!response.ok) throw new Error('Session expired');
        if (active) setAuthState('authenticated');
      } catch {
        // Token is invalid / expired — clean up and redirect
        clearToken();
        localStorage.removeItem('userPersona');
        if (active) setAuthState('unauthenticated');
      }
    };

    void validate();

    // Re-check when the tab regains focus (user tabs back in after logging out elsewhere)
    window.addEventListener('focus', validate);

    // React to localStorage changes from other tabs (logout in tab A → locks tab B instantly)
    const onStorage = (event) => {
      if (event.key === 'token') void validate();
    };
    window.addEventListener('storage', onStorage);

    return () => {
      active = false;
      window.removeEventListener('focus', validate);
      window.removeEventListener('storage', onStorage);
    };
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