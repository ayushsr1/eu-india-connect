import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function Auth() {
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);

  const planId = searchParams.get('plan') || location.state?.plan;
  const planName = location.state?.planName;
  const planPrice = location.state?.price;
  const modeParam = searchParams.get('mode') || location.state?.mode;

  // Sign Up UI comes FIRST when selecting a tier plan or mode=signup
  const [isLogin, setIsLogin] = useState(() => {
    if (modeParam === 'login') return true;
    if (modeParam === 'signup' || planId) return false;
    return false;
  });

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [persona, setPersona] = useState('business');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  // Keep isLogin in sync if mode param changes
  useEffect(() => {
    if (modeParam === 'login') setIsLogin(true);
    else if (modeParam === 'signup' || planId) setIsLogin(false);
  }, [modeParam, planId]);

  const handleModeToggle = () => {
    const nextIsLogin = !isLogin;
    const nextParams = new URLSearchParams(location.search);

    nextParams.set('mode', nextIsLogin ? 'login' : 'signup');
    if (planId) nextParams.set('plan', planId);

    navigate(`${location.pathname}?${nextParams.toString()}`, { replace: true });
    setIsLogin(nextIsLogin);
    setError('');
    setMessage('');
    setPassword('');
    setConfirmPassword('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:1337';
    const MEMBERSHIP_URL = import.meta.env.VITE_MEMBERSHIP_URL || 'http://localhost:5173';

    const endpoint = `${API_BASE}/api/auth/users-auth`;

    try {
      if (!isLogin && password !== confirmPassword) {
        setError('Passwords do not match. Please re-enter.');
        setLoading(false);
        return;
      }

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, isLogin, persona }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Authentication processing failed.');
      }

      // Store JWT token and persona on both Sign Up and Sign In
      let userPersona = persona;
      let currentPlan = 'free'; // default tier

      if (data.token) {
        localStorage.setItem('token', data.token);
        try {
          const payload = JSON.parse(atob(data.token.split('.')[1]));
          userPersona = payload.persona || persona || 'business';
          currentPlan = payload.planId || 'free'; // 🚀 Extract securely from JWT
        } catch (err) {
          // fallback
        }
      }

      localStorage.setItem('userPersona', userPersona);
      

      setLoading(false);

      // Redirect user directly into the NetworkSandbox
      window.location.href = `${MEMBERSHIP_URL}/member-space`;

    } catch (err) {
      setLoading(false);
      setError(err.message);
    }
  };

  return (
    <div style={styles.outerContainer}>
      <div style={styles.card}>
        <div style={styles.header}>
          <span style={styles.badge}>EU-INDIA CONNECT PORTAL</span>
                    
          <h2 style={styles.title}>{isLogin ? 'Welcome Back' : 'Create Your Account'}</h2>          
          
        </div>

        <form onSubmit={handleSubmit} style={styles.form} autoComplete="on">
          {!isLogin && (
            <div style={styles.inputGroup}>
              <label style={styles.label}>Select Your Primary Stakeholder Role</label>
              <select
                value={persona}
                onChange={(e) => setPersona(e.target.value)}
                style={styles.select}
              >
                <option value="business">Company / Corporate Member</option>
                <option value="consultant">Business Consultant / Trade Professional</option>
                <option value="professional">Working Professional / Tech Specialist</option>
                <option value="policy">Policy Enthusiast / Researcher</option>
                <option value="student">EU / India Academic Student</option>
              </select>
            </div>
          )}

          <div style={styles.inputGroup}>
            <label style={styles.label}>Institutional / Corporate Email</label>
            <input
              type="email"
              placeholder="name@organization.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="username"
              style={styles.input}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Enter Password</label>
            <input
              type="password"
              placeholder="••••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete={isLogin ? 'current-password' : 'new-password'}
              style={styles.input}
            />
            {!isLogin && (
              <>
                <label style={styles.label}>Confirm Password</label>
                <input
                  type="password"
                  placeholder="••••••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  autoComplete="new-password"
                  style={styles.input}
                />
              </>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              ...styles.button,
              opacity: loading ? 0.7 : 1,
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
            {loading ? 'Processing...' : (isLogin ? 'Sign In to Portal →' : 'Sign Up →')}
          </button>
        </form>

        {/* Error and Success messages */}
        {error && (
          <div style={styles.errorBox} role="alert">
            ⚠️ {error}
          </div>
        )}
        {message && (
          <div style={styles.successBox} role="status">
            🎉 <strong>{message}</strong>
          </div>
        )}

        <div style={styles.footerToggle}>
          <p style={styles.toggleText}>
            {isLogin ? "New to EU-India Connect? " : "Already hold an active membership? "}
            <button
              onClick={handleModeToggle}
              style={styles.textButton}
            >
              {isLogin ? 'Create an Account' : 'Sign In'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

// Professional, high-end institutional styling layout object
const styles = {
  outerContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#0b132b',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    padding: '20px',
  },
  card: {
    width: '100%',
    maxWidth: '460px',
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    padding: '40px',
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)',
  },
  header: {
    marginBottom: '24px',
    textAlign: 'center',
  },
  badge: {
    display: 'inline-block',
    fontSize: '11px',
    fontWeight: '700',
    letterSpacing: '1.2px',
    color: '#1d3557',
    backgroundColor: '#f1faee',
    padding: '4px 10px',
    borderRadius: '20px',
    marginBottom: '12px',
  },
  tierBadge: {
    display: 'block',
    fontSize: '12px',
    fontWeight: '800',
    letterSpacing: '0.5px',
    color: '#c2410c',
    backgroundColor: '#ffedd5',
    border: '1px solid #fed7aa',
    padding: '6px 12px',
    borderRadius: '8px',
    marginBottom: '12px',
  },
  quickToggleHeader: {
    marginTop: '12px',
    padding: '8px 12px',
    backgroundColor: '#f8fafc',
    borderRadius: '8px',
    border: '1px solid #e2e8f0',
    display: 'inline-block',
  },
  quickToggleText: {
    fontSize: '13px',
    color: '#64748b',
  },
  headerLinkButton: {
    background: 'none',
    border: 'none',
    color: '#2563eb',
    fontWeight: '700',
    cursor: 'pointer',
    padding: 0,
    fontSize: '13px',
    textDecoration: 'underline',
  },
  title: {
    fontSize: '24px',
    color: '#111827',
    fontWeight: '700',
    margin: '0 0 8px 0',
  },
  subtitle: {
    fontSize: '14px',
    color: '#4b5563',
    lineHeight: '1.5',
    margin: 0,
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  label: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#374151',
  },
  input: {
    padding: '12px 14px',
    borderRadius: '8px',
    border: '1px solid #d1d5db',
    fontSize: '14px',
    outline: 'none',
    transition: 'border-color 0.2s',
  },
  select: {
    padding: '12px 14px',
    borderRadius: '8px',
    border: '1px solid #d1d5db',
    fontSize: '14px',
    backgroundColor: '#fff',
    outline: 'none',
    cursor: 'pointer',
  },
  button: {
    marginTop: '8px',
    padding: '13px',
    backgroundColor: '#1d3557',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '15px',
    fontWeight: '600',
    transition: 'background-color 0.2s',
  },
  errorBox: {
    backgroundColor: '#fee2e2',
    color: '#991b1b',
    padding: '10px 14px',
    borderRadius: '6px',
    fontSize: '13px',
    marginBottom: '16px',
  },
  successBox: {
    backgroundColor: '#d1fae5',
    color: '#065f46',
    padding: '10px 14px',
    borderRadius: '6px',
    fontSize: '13px',
    marginBottom: '16px',
  },
  footerToggle: {
    marginTop: '24px',
    textAlign: 'center',
    borderTop: '1px solid #f3f4f6',
    paddingTop: '16px',
  },
  toggleText: {
    fontSize: '13px',
    color: '#6b7280',
    margin: 0,
  },
  textButton: {
    background: 'none',
    border: 'none',
    color: '#1d3557',
    fontWeight: '600',
    cursor: 'pointer',
    padding: 0,
    textDecoration: 'underline',
  },
};