import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice';
import './Navbar.css';

export default function Navbar() {
  const { isAuthenticated, user } = useSelector(state => state.auth);
  const { totalQuantity } = useSelector(state => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const toggleTheme = () => setTheme(prev => (prev === 'light' ? 'dark' : 'light'));

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  const handleAboutClick = (e) => {
    e.preventDefault();
    const scrollToAbout = () => {
      const section = document.getElementById('about');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };
    if (location.pathname !== '/') {
      navigate('/');
      // wait briefly for route to render, then scroll
      setTimeout(scrollToAbout, 300);
    } else {
      scrollToAbout();
    }
    setMenuOpen(false);
  };

  const isAdmin = user?.roles?.includes('ROLE_ADMIN');
  const isActive = (path) => location.pathname === path;

  return (
    <>
      <header className={`navbar-header ${scrolled ? 'scrolled' : ''}`}>
        {/* Scroll progress bar */}
        <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />

        <div className="navbar-container">

          {/* Logo */}
          <Link to="/" className="navbar-logo">
            Shop<span className="logo-highlight">Easy</span>
            <span className="logo-dot" />
          </Link>

          {/* Center nav links */}
          <nav className={`navbar-nav ${menuOpen ? 'mobile-open' : ''}`}>
            <Link to="/"       className={`nav-link ${isActive('/') ? 'active' : ''}`}>Home</Link>
            <a href="#about"   className="nav-link" onClick={handleAboutClick}>About</a>
            <Link to="/shop"   className={`nav-link ${isActive('/shop') ? 'active' : ''}`}>Shop</Link>
            <Link to="/cart"   className={`nav-link cart-nav-link ${isActive('/cart') ? 'active' : ''}`}>
              Cart
              {totalQuantity > 0 && (
                <span className="cart-count-badge">{totalQuantity}</span>
              )}
            </Link>
            {isAdmin && (
              <Link to="/admin" className={`nav-link admin-link ${isActive('/admin') ? 'active' : ''}`}>
                Admin
              </Link>
            )}
          </nav>

          {/* Right side: Auth + Theme */}
          <div className="navbar-right">
            {isAuthenticated ? (
              <div className="user-area">
                <div className="user-avatar-sm">
                  {user?.username?.[0]?.toUpperCase() || 'U'}
                </div>
                <span className="user-name-label">{user?.username}</span>
                <button type="button" className="btn btn-outline-sm" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            ) : (
              <div className="auth-area">
                <Link to="/login"    className={`nav-link ${isActive('/login') ? 'active' : ''}`}>Login</Link>
                <Link to="/register" className="btn btn-primary btn-sm signup-btn">Sign Up</Link>
              </div>
            )}

            {/* Theme toggle — top right */}
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
              aria-label="Toggle theme"
            >
              <span className="theme-icon-inner">
                {theme === 'light' ? '🌙' : '☀️'}
              </span>
            </button>

            {/* Mobile hamburger */}
            <button
              className={`mobile-toggle ${menuOpen ? 'open' : ''}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <span className="bar" />
              <span className="bar" />
              <span className="bar" />
            </button>
          </div>

        </div>
      </header>

      {/* Mobile overlay */}
      {menuOpen && (
        <div className="mobile-backdrop" onClick={() => setMenuOpen(false)} />
      )}
    </>
  );
}
