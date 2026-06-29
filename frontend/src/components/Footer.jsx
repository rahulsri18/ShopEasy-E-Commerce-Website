import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      {/* Gradient top border */}
      <div className="footer-top-line" />

      {/* Animated background glows */}
      <div className="footer-bg-glow footer-glow-1" />
      <div className="footer-bg-glow footer-glow-2" />

      <div className="footer-main">
        <div className="footer-container">

          {/* Brand column */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              Shop<span>Easy</span>
            </Link>
            <p className="footer-tagline">
              Premium tech accessories and ergonomic essentials — curated for modern creators and professionals.
            </p>

            {/* Social links */}
            <div className="footer-socials">
              {[
                { icon: '𝕏', label: 'Twitter / X', href: '#' },
                { icon: 'in', label: 'LinkedIn', href: '#' },
                { icon: 'f', label: 'Facebook', href: '#' },
                { icon: '▶', label: 'YouTube', href: '#' },
                { icon: '◉', label: 'Instagram', href: '#' },
              ].map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  className="social-btn"
                  aria-label={s.label}
                  onClick={e => e.preventDefault()}
                >
                  {s.icon}
                </a>
              ))}
            </div>

            {/* Trust badges */}
            <div className="footer-trust-row">
              <div className="trust-badge">
                <span>🔒</span> SSL Secured
              </div>
              <div className="trust-badge">
                <span>💳</span> Stripe Payments
              </div>
            </div>
          </div>

          {/* Shop links */}
          <div className="footer-col">
            <h5 className="footer-col-title">Shop</h5>
            <ul className="footer-links-list">
              {[
                { label: 'All Products', to: '/shop' },
                { label: '🎧 Audio', to: '/shop?category=Audio' },
                { label: '⌨️ Peripherals', to: '/shop?category=Peripherals' },
                { label: '🪑 Furniture', to: '/shop?category=Furniture' },
                { label: '🖥️ Displays', to: '/shop?category=Displays' },
                { label: '⌚ Wearables', to: '/shop?category=Wearables' },
              ].map(l => (
                <li key={l.label}>
                  <Link to={l.to} className="footer-link">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company links */}
          <div className="footer-col">
            <h5 className="footer-col-title">Company</h5>
            <ul className="footer-links-list">
              {[
                { label: 'About Us', href: '#' },
                { label: 'Careers', href: '#' },
                { label: 'Blog', href: '#' },
                { label: 'Press', href: '#' },
                { label: 'Contact Support', href: '#' },
                { label: 'Privacy Policy', href: '#' },
              ].map(l => (
                <li key={l.label}>
                  <a href={l.href} className="footer-link" onClick={e => e.preventDefault()}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer-newsletter">
            <h5 className="footer-col-title">Stay in the Loop</h5>
            <p className="newsletter-desc">
              Get exclusive deals, product drops, and creator tips delivered weekly.
            </p>

            {subscribed ? (
              <div className="newsletter-success">
                <span className="success-check">✓</span>
                <p>You're subscribed! Welcome aboard.</p>
              </div>
            ) : (
              <form className="newsletter-form" onSubmit={handleSubscribe}>
                <div className="newsletter-input-wrap">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                  />
                  <button type="submit" className="btn btn-primary btn-sm newsletter-btn">
                    Subscribe
                  </button>
                </div>
              </form>
            )}

            <p className="newsletter-privacy">
              🔒 No spam. Unsubscribe anytime. 100% free.
            </p>

            {/* App download suggestion */}
            <div className="app-badges">
              <div className="app-badge">
                <span className="app-icon">🍎</span>
                <div>
                  <p className="app-store-line">Download on the</p>
                  <strong>App Store</strong>
                </div>
              </div>
              <div className="app-badge">
                <span className="app-icon">▶</span>
                <div>
                  <p className="app-store-line">Get it on</p>
                  <strong>Google Play</strong>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Footer bottom bar */}
      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <p className="footer-copyright">
            © {year} ShopEasy Inc. All rights reserved. Built with ♥ for creators worldwide.
          </p>
          <div className="footer-bottom-links">
            <a href="#" onClick={e => e.preventDefault()}>Terms of Service</a>
            <span className="divider">·</span>
            <a href="#" onClick={e => e.preventDefault()}>Privacy Policy</a>
            <span className="divider">·</span>
            <a href="#" onClick={e => e.preventDefault()}>Cookie Policy</a>
          </div>
          <div className="payment-methods">
            {['VISA', 'MC', 'AMEX', 'PayPal', 'Apple Pay'].map(m => (
              <span key={m} className="payment-chip">{m}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
