import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './About.css';

function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

const TEAM = [
  { name: 'Aryan Mehta',    role: 'CEO & Founder',      emoji: '👨‍💼', desc: 'Visionary behind ShopEasy. Passionate about design & tech.' },
  { name: 'Priya Sharma',   role: 'Head of Products',   emoji: '👩‍🎨', desc: 'Curates every product to meet our quality standards.' },
  { name: 'Rohan Verma',    role: 'Lead Engineer',      emoji: '👨‍💻', desc: 'Builds the technology that powers seamless shopping.' },
  { name: 'Sneha Kapoor',   role: 'Customer Experience',emoji: '👩‍💼', desc: 'Ensures every customer feels valued and heard.' },
];

const VALUES = [
  { icon: '🏆', title: 'Quality First',      desc: 'Every product passes a rigorous 47-point inspection before listing.' },
  { icon: '🌍', title: 'Sustainability',     desc: 'Committed to eco-friendly packaging and carbon-neutral delivery.' },
  { icon: '🤝', title: 'Customer Trust',     desc: 'Transparent pricing, no hidden fees, honest reviews.' },
  { icon: '⚡', title: 'Innovation',         desc: 'Always improving — faster checkout, smarter recommendations.' },
  { icon: '🛡️', title: 'Security',          desc: 'Bank-grade encryption on every transaction, always.' },
  { icon: '❤️', title: 'Community',         desc: 'Built by creators, for creators. We listen and grow together.' },
];

export default function About() {
  useScrollReveal();

  return (
    <div className="about-page">

      {/* ── Hero ── */}
      <section className="about-hero">
        <div className="about-hero-blobs">
          <div className="ab-blob ab-blob-1" />
          <div className="ab-blob ab-blob-2" />
        </div>
        <div className="about-hero-content fade-in-element">
          <span className="section-eyebrow">Our Story</span>
          <h1 className="about-title">
            Built for Creators,<br />
            <span className="gradient-text">By Creators</span>
          </h1>
          <p className="about-subtitle">
            ShopEasy was founded in 2024 with one mission: make premium workspace gear accessible to every professional,
            student, and creator — without the premium price tag confusion.
          </p>
          <div className="about-hero-actions">
            <Link to="/shop" className="btn btn-primary btn-lg">Explore the Shop</Link>
            <Link to="/register" className="btn btn-secondary btn-lg">Join the Community</Link>
          </div>
        </div>
      </section>

      {/* ── Mission strip ── */}
      <section className="mission-strip glass-panel reveal">
        <div className="mission-item">
          <span className="mission-num gradient-text">12,400+</span>
          <span className="mission-label">Happy Customers</span>
        </div>
        <div className="mission-divider" />
        <div className="mission-item">
          <span className="mission-num gradient-text">500+</span>
          <span className="mission-label">Products Curated</span>
        </div>
        <div className="mission-divider" />
        <div className="mission-item">
          <span className="mission-num gradient-text">4.9★</span>
          <span className="mission-label">Average Rating</span>
        </div>
        <div className="mission-divider" />
        <div className="mission-item">
          <span className="mission-num gradient-text">30</span>
          <span className="mission-label">Day Returns</span>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="values-section">
        <div className="section-header reveal">
          <span className="section-eyebrow">What We Stand For</span>
          <h2 className="section-title">Our Core <span className="gradient-text">Values</span></h2>
        </div>
        <div className="values-grid stagger-children">
          {VALUES.map(v => (
            <div key={v.title} className="value-card glass-panel reveal">
              <span className="value-icon">{v.icon}</span>
              <h3>{v.title}</h3>
              <p>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Team ── */}
      <section className="team-section">
        <div className="section-header reveal">
          <span className="section-eyebrow">The People Behind It</span>
          <h2 className="section-title">Meet the <span className="gradient-text">Team</span></h2>
        </div>
        <div className="team-grid stagger-children">
          {TEAM.map(m => (
            <div key={m.name} className="team-card glass-panel reveal">
              <div className="team-avatar">{m.emoji}</div>
              <h3 className="team-name">{m.name}</h3>
              <span className="team-role">{m.role}</span>
              <p className="team-desc">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="about-cta reveal">
        <div className="cta-glow-1" /><div className="cta-glow-2" />
        <div className="cta-content">
          <h2 className="cta-title">Ready to <span className="gradient-text">Upgrade?</span></h2>
          <p>Join thousands of professionals who trust ShopEasy for their workspace needs.</p>
          <div className="cta-actions">
            <Link to="/shop" className="btn btn-primary btn-lg">Shop Now</Link>
            <Link to="/register" className="btn btn-secondary btn-lg">Create Account</Link>
          </div>
        </div>
      </section>

    </div>
  );
}
