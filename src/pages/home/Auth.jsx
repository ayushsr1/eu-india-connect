import React, { useState } from 'react';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [persona, setPersona] = useState('business'); // business, consultant, professional, policy, student
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5173';
    const MEMBERSHIP_URL = import.meta.env.VITE_MEMBERSHIP_URL || 'http://localhost:5173';

    // Pointing to your backend processing script
    const endpoint = `${API_BASE}/scripts/users-auth.js`;

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // Added action flag so your backend knows whether it's login or signup
        body: JSON.stringify({ email, password, persona, isLogin }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Authentication processing failed.');
      }

      if (isLogin) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('userPersona', persona);
        
        setLoading(false);
        // Fixed: Redirecting safely to the subdomain dashboard routes
        window.location.href = persona === 'business' 
          ? `${MEMBERSHIP_URL}/dashboard/corporate` 
          : `${MEMBERS_URL}/dashboard/hub`;
      } else {
        setLoading(false);
        setMessage('Registration successful. Please verify your credentials and sign in.');
        setIsLogin(true);
        setPassword('');
      }
      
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
          <h2 style={styles.title}>{isLogin ? 'Welcome Back' : 'Join the Network'}</h2>
          <p style={styles.subtitle}>
            {isLogin 
              ? 'Access bilateral trade data, policy intelligence, and expert networks.' 
              : 'Register to connect across European and Indian trade, tech, and policy corridors.'}
          </p>
        </div>

        {error && <div style={styles.errorBox}>{error}</div>}
        {message && <div style={styles.successBox}>{message}</div>}

        <form onSubmit={handleSubmit} style={styles.form}>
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
              style={styles.input}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Secure Password</label>
            <input
              type="password"
              placeholder="••••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={styles.input}
            />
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
            {loading ? 'Authenticating...' : (isLogin ? 'Sign In to Portal' : 'Complete Registration')}
          </button>
        </form>

        <div style={styles.footerToggle}>
          <p style={styles.toggleText}>
            {isLogin ? "New to EU-India Connect? " : "Already hold an active membership? "}
            <button 
              onClick={() => { setIsLogin(!isLogin); setError(''); setMessage(''); }}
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

// Professional, high-end institutional styling layout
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