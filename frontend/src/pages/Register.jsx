import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Register.css';

export default function Register() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isAdminCheckbox, setIsAdminCheckbox] = useState(false);

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim() || !email.trim() || !password.trim()) {
      setErrorMessage('Please fill out all input fields.');
      return;
    }

    setLoading(true);
    setErrorMessage('');
    setSuccessMessage('');

    const roles = isAdminCheckbox ? ['admin'] : ['user'];

    fetch('http://localhost:8080/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ username, email, password, roles })
    })
      .then(res => {
        return res.json().then(data => {
          if (!res.ok) {
            throw new Error(data.message || 'Registration failed');
          }
          return data;
        });
      })
      .then(() => {
        setSuccessMessage('Registration completed! Redirecting to login page...');
        setLoading(false);
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      })
      .catch(err => {
        setErrorMessage(err.message);
        setLoading(false);
      });
  };

  return (
    <div className="register-page fade-in-element">
      <div className="register-card glass-panel">
        <h2 className="register-title">Create Account</h2>
        <p className="register-subtitle">Register to unlock fast shipping, saved addresses, and order history.</p>

        {errorMessage && (
          <div className="register-error-banner">
            {errorMessage}
          </div>
        )}

        {successMessage && (
          <div className="register-success-banner">
            {successMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="register-form">
          <div className="input-group">
            <label>Username</label>
            <input 
              type="text" 
              value={username} 
              onChange={e => setUsername(e.target.value)} 
              placeholder="Pick a unique username" 
              required 
            />
          </div>

          <div className="input-group">
            <label>Email Address</label>
            <input 
              type="email" 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              placeholder="Enter your email" 
              required 
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input 
              type="password" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              placeholder="Create a strong password" 
              required 
            />
          </div>

          <div className="admin-checkbox-group">
            <input 
              type="checkbox" 
              id="adminCheckbox"
              checked={isAdminCheckbox}
              onChange={e => setIsAdminCheckbox(e.target.checked)}
            />
            <label htmlFor="adminCheckbox">Register as Administrator (Demo Admin Role)</label>
          </div>

          <button type="submit" className="btn btn-primary register-btn" disabled={loading}>
            {loading ? 'Creating Profile...' : 'Sign Up'}
          </button>
        </form>

        <p className="register-footer">
          Already have an account? <Link to="/login">Sign in here</Link>
        </p>
      </div>
    </div>
  );
}
