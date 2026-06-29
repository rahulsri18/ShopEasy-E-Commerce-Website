import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loginStart, loginSuccess, loginFailure } from '../redux/authSlice';
import './Login.css';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const { loading, error, isAuthenticated } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectTo = searchParams.get('redirect') || '/';

  useEffect(() => {
    if (isAuthenticated) {
      navigate(redirectTo.startsWith('/') ? redirectTo : `/${redirectTo}`);
    }
  }, [isAuthenticated, navigate, redirectTo]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setErrorMessage('Please enter both username and password.');
      return;
    }

    setErrorMessage('');
    dispatch(loginStart());

    fetch('http://localhost:8080/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ username, password })
    })
      .then(res => {
        if (!res.ok) {
          throw new Error('Invalid credentials or server unavailable.');
        }
        return res.json();
      })
      .then(data => {
        dispatch(loginSuccess(data));
      })
      .catch(err => {
        dispatch(loginFailure(err.message));
      });
  };

  return (
    <div className="login-page fade-in-element">
      <div className="login-card glass-panel">
        <div className="login-icon">🔐</div>
        <h2 className="login-title">Welcome Back</h2>
        <p className="login-subtitle">Sign in to your account to manage orders and access checkout.</p>

        {(errorMessage || error) && (
          <div className="login-error-banner">
            {errorMessage || error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <label>Username</label>
            <input 
              type="text" 
              value={username} 
              onChange={e => setUsername(e.target.value)} 
              placeholder="Enter your username" 
              required 
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input 
              type="password" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              placeholder="Enter your password" 
              required 
            />
          </div>

          <button type="submit" className="btn btn-primary login-btn" disabled={loading}>
            {loading ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>

        <p className="login-footer">
          Don't have an account? <Link to="/register">Create one here</Link>
        </p>

        <div className="login-demo-helper">
          <p><strong>Demo Credentials:</strong></p>
          <p>Standard User: <code>user</code> / <code>user123</code></p>
          <p>Administrator: <code>admin</code> / <code>admin123</code></p>
        </div>
      </div>
    </div>
  );
}
