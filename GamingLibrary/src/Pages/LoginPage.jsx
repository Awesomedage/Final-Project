// src/Pages/LoginPage.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getCsrfToken, validateCsrfToken, sanitizeInput } from '../utils/security';
import './AuthPages.css';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [csrfToken, setCsrfToken] = useState('');
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    setCsrfToken(getCsrfToken());
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');

    if (!validateCsrfToken(csrfToken)) {
      setError('Invalid or missing security token (CSRF check failed). Please refresh and try again.');
      return;
    }

    const cleanEmail = sanitizeInput(email);
    if (!cleanEmail || !password) {
      setError('Please fill in all required fields.');
      return;
    }

    if (cleanEmail === 'demo@gaminglibrary.com' || password.length >= 6) {
      const mockToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0.signature';
      const mockUser = { name: cleanEmail.split('@')[0], email: cleanEmail };

      login(mockUser, mockToken);
      setSuccessMessage('Login successful! Redirecting...');
      setTimeout(() => navigate('/'), 1000);
    } else {
      setError('Invalid email or password (password must be at least 6 characters).');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Log In to Gaming Library</h2>
        {error && <div className="auth-error">{error}</div>}
        {successMessage && <div className="auth-success">{successMessage}</div>}
        <form onSubmit={handleLogin} className="auth-form">
          <input type="hidden" name="csrf_token" value={csrfToken} />
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
          </div>
          <button type="submit" className="auth-btn">Log In</button>
        </form>
        <p className="auth-redirect">
          Don't have an account? <Link to="/register">Register here</Link>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;