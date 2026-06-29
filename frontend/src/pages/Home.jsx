import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import SkeletonCard from '../components/SkeletonCard';
import './Home.css';

/* ── Scroll reveal hook ───────────────────────────────────── */
function useScrollReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    elements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

/* ── Animated counter hook ───────────────────────────────── */
function useCounter(target, duration = 2000, startOnVisible = false) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        let start = 0;
        const step = target / (duration / 16);
        const timer = setInterval(() => {
          start += step;
          if (start >= target) {
            setCount(target);
            clearInterval(timer);
          } else {
            setCount(Math.floor(start));
          }
        }, 16);
        observer.disconnect();
      }
    }, { threshold: 0.5 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return { count, ref };
}

/* ── Particle canvas component ───────────────────────────── */
function ParticleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2.5 + 0.5,
      dx: (Math.random() - 0.5) * 0.5,
      dy: -Math.random() * 0.6 - 0.2,
      alpha: Math.random() * 0.5 + 0.2,
    }));

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        ctx.fillStyle = isDark
          ? `rgba(167, 139, 250, ${p.alpha})`
          : `rgba(124, 58, 237, ${p.alpha * 0.6})`;
        ctx.fill();

        p.x += p.dx;
        p.y += p.dy;
        if (p.y < -5) p.y = canvas.height + 5;
        if (p.x < -5) p.x = canvas.width + 5;
        if (p.x > canvas.width + 5) p.x = -5;
      });
      animId = requestAnimationFrame(draw);
    }

    draw();

    const handleResize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="particle-canvas" />;
}

/* ── Stat card ───────────────────────────────────────────── */
function StatCard({ value, suffix = '', label, delay = 0 }) {
  const { count, ref } = useCounter(value, 1800);
  return (
    <div className="stat-card glass-panel reveal" ref={ref} style={{ transitionDelay: `${delay}s` }}>
      <div className="stat-number gradient-text">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const heroRef = useRef(null);
  useScrollReveal();

  /* Parallax on hero */
  useEffect(() => {
    const handleScroll = () => {
      const hero = heroRef.current;
      if (!hero) return;
      const scrolled = window.scrollY;
      const blobs = hero.querySelectorAll('.hero-blob');
      blobs.forEach((blob, i) => {
        const factor = (i + 1) * 0.15;
        blob.style.transform = `translateY(${scrolled * factor}px)`;
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    fetch('http://localhost:8080/api/products')
      .then(res => {
        if (!res.ok) throw new Error('Failed to load products');
        return res.json();
      })
      .then(data => {
        setFeaturedProducts(data.slice(0, 3));
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="home-page">

      {/* ══════════ HERO ══════════ */}
      <section className="hero-section" ref={heroRef}>
        <ParticleCanvas />

        {/* Animated background blobs */}
        <div className="hero-blobs">
          <div className="hero-blob blob-1" />
          <div className="hero-blob blob-2" />
          <div className="hero-blob blob-3" />
        </div>

        {/* Orbiting ring */}
        <div className="hero-orbit">
          <div className="orbit-ring" />
          <div className="orbit-dot" />
        </div>

        <div className="hero-content">
          <div className="hero-tagline-wrap fade-in-element" style={{ animationDelay: '0.1s' }}>
            <span className="hero-tagline-dot" />
            <span className="hero-tagline">✦ Premium Tech Experience</span>
          </div>

          <h1 className="hero-title fade-in-element" style={{ animationDelay: '0.25s' }}>
            Elevate Your
            <br />
            <span className="gradient-text">Workspace</span>
            <br />
            To New Heights
          </h1>

          <p className="hero-desc fade-in-element" style={{ animationDelay: '0.4s' }}>
            Discover a curated collection of ultra-responsive mechanical keyboards, studio-grade headphones,
            and ergonomic workspace designs built to enhance your creativity.
          </p>

          <div className="hero-actions fade-in-element" style={{ animationDelay: '0.55s' }}>
            <Link to="/shop" className="btn btn-primary btn-lg hero-cta">
              <span className="btn-text">Shop Collection</span>
              <span className="btn-arrow">→</span>
            </Link>
            <Link to="/shop?category=Peripherals" className="btn btn-secondary btn-lg">
              Explore Peripherals
            </Link>
          </div>

          <div className="hero-trust fade-in-element" style={{ animationDelay: '0.7s' }}>
            <div className="trust-item">
              <span className="trust-icon">🔒</span>
              <span>Secure Checkout</span>
            </div>
            <div className="trust-item">
              <span className="trust-icon">🚀</span>
              <span>Fast Delivery</span>
            </div>
            <div className="trust-item">
              <span className="trust-icon">↩️</span>
              <span>30-Day Returns</span>
            </div>
          </div>
        </div>

        <div className="hero-visual fade-in-element" style={{ animationDelay: '0.3s' }}>
          <div className="hero-3d-card">
            <div className="card-inner">
              <div className="card-glow" />
              <div className="floating-product-img">
                <img
                  src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80"
                  alt="Premium Headphones"
                />
              </div>
              <div className="card-badge-group">
                <span className="card-badge-pill">⭐ 4.9 Rating</span>
                <span className="card-badge-pill">🔥 Trending</span>
              </div>
              <div className="card-price-tag">$199.99</div>
            </div>
          </div>

          {/* Mini floating cards */}
          <div className="mini-card mini-card-1 glass-panel">
            <span className="mini-icon">📦</span>
            <div>
              <strong>12,400+</strong>
              <p>Orders Shipped</p>
            </div>
          </div>
          <div className="mini-card mini-card-2 glass-panel">
            <span className="mini-icon">⭐</span>
            <div>
              <strong>4.9/5</strong>
              <p>Customer Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ MARQUEE TICKER ══════════ */}
      <div className="marquee-wrapper">
        <div className="marquee-track">
          {['Audio Mastery', 'Mechanical Keyboards', 'Ultra-wide Monitors', 'Ergonomic Chairs', 'Smart Wearables', 'Next-Gen Peripherals',
            'Audio Mastery', 'Mechanical Keyboards', 'Ultra-wide Monitors', 'Ergonomic Chairs', 'Smart Wearables', 'Next-Gen Peripherals']
            .map((item, i) => (
              <span key={i} className="marquee-item">
                <span className="marquee-dot">✦</span> {item}
              </span>
            ))}
        </div>
      </div>

      {/* ══════════ STATS ══════════ */}
      <section className="stats-section">
        <StatCard value={12400} suffix="+" label="Happy Customers" delay={0} />
        <StatCard value={500} suffix="+" label="Products Curated" delay={0.1} />
        <StatCard value={98} suffix="%" label="Satisfaction Rate" delay={0.2} />
        <StatCard value={30} suffix=" Day" label="Return Policy" delay={0.3} />
      </section>

      {/* ══════════ CATEGORIES ══════════ */}
      <section className="categories-section">
        <div className="section-header reveal">
          <p className="section-eyebrow">Browse by Category</p>
          <h2 className="section-title">Shop Your <span className="gradient-text">Passion</span></h2>
          <p className="section-sub">Precision-engineered products for every kind of creator and professional.</p>
        </div>

        <div className="categories-grid stagger-children">
          {[
            { to: '/shop?category=Audio', cls: 'audio', icon: '🎧', name: 'Audio', desc: 'Studio-grade Sound', badge: 'Bestseller', color: '#7c3aed' },
            { to: '/shop?category=Peripherals', cls: 'peripherals', icon: '⌨️', name: 'Peripherals', desc: 'Mechanical & Precision', badge: 'Popular', color: '#06b6d4' },
            { to: '/shop?category=Furniture', cls: 'furniture', icon: '🪑', name: 'Furniture', desc: 'Ergonomic Design', badge: 'Comfort', color: '#10b981' },
            { to: '/shop?category=Displays', cls: 'displays', icon: '🖥️', name: 'Displays', desc: '4K Ultra-wide', badge: 'Premium', color: '#f59e0b' },
            { to: '/shop?category=Wearables', cls: 'wearables', icon: '⌚', name: 'Wearables', desc: 'Smart Technology', badge: 'New', color: '#ec4899' },
          ].map(cat => (
            <Link key={cat.name} to={cat.to} className={`category-card glass-panel ${cat.cls} reveal`}>
              <div className="category-glow" style={{ '--cat-color': cat.color }} />
              <div className="category-icon-wrap">
                <span className="category-icon">{cat.icon}</span>
              </div>
              <span className="category-badge">{cat.badge}</span>
              <h3>{cat.name}</h3>
              <p>{cat.desc}</p>
              <span className="category-arrow">→</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ══════════ FEATURED PRODUCTS ══════════ */}
      <section className="featured-section">
        <div className="section-header reveal">
          <p className="section-eyebrow">Hand-Picked for You</p>
          <h2 className="section-title">Featured <span className="gradient-text">Gear</span></h2>
          <p className="section-sub">Our most sought-after products — loved by creators and professionals worldwide.</p>
        </div>

        {loading ? (
          <div className="products-grid stagger-children">
            <SkeletonCard /><SkeletonCard /><SkeletonCard />
          </div>
        ) : featuredProducts.length > 0 ? (
          <div className="products-grid stagger-children">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : null}

        <div className="view-all-wrap reveal">
          <Link to="/shop" className="btn btn-primary btn-lg">
            View All Products <span>→</span>
          </Link>
        </div>
      </section>

      {/* ══════════ FEATURES STRIP ══════════ */}
      <section className="features-strip">
        {[
          { icon: '🏆', title: 'Premium Quality', desc: 'Every product passes our 47-point quality inspection.' },
          { icon: '⚡', title: 'Fast Shipping', desc: 'Express delivery in 2-3 business days, nationwide.' },
          { icon: '🛡️', title: '2-Year Warranty', desc: 'Extended coverage on all electronics and accessories.' },
          { icon: '💳', title: 'Secure Payments', desc: 'Bank-grade encryption powered by Stripe.' },
        ].map((f, i) => (
          <div key={i} className="feature-item glass-panel reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
            <span className="feature-icon">{f.icon}</span>
            <div>
              <h4>{f.title}</h4>
              <p>{f.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* ══════════ ABOUT SECTION ══════════ */}
      <section id="about" className="about-section">
        <div className="about-inner glass-panel">
          {/* Left — text */}
          <div className="about-text">
            <p className="section-eyebrow">Who We Are</p>
            <h2 className="about-heading">
              Built for Creators,<br />
              <span className="gradient-text">By Creators</span>
            </h2>
            <p className="about-body">
              ShopEasy was founded with one mission — make premium workspace gear genuinely accessible.
              We hand-pick every product, scrutinise quality, and negotiate fair pricing so you can
              focus on your craft, not the shopping.
            </p>
            <div className="about-pillars">
              {[
                { icon: '🏆', label: 'Quality Guaranteed' },
                { icon: '🔒', label: 'Secure Payments'   },
                { icon: '🚀', label: 'Fast Delivery'     },
                { icon: '↩️', label: '30-Day Returns'    },
              ].map(p => (
                <div key={p.label} className="about-pillar">
                  <span className="pillar-icon">{p.icon}</span>
                  <span className="pillar-label">{p.label}</span>
                </div>
              ))}
            </div>
            <Link to="/shop" className="btn btn-primary about-cta-btn">
              Explore the Collection →
            </Link>
          </div>

          {/* Right — image collage */}
          <div className="about-visual">
            <div className="about-img-main">
              <img
                src="https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=700&auto=format&fit=crop&q=80"
                alt="Modern workspace setup"
              />
            </div>
            <div className="about-img-secondary">
              <img
                src="https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&auto=format&fit=crop&q=80"
                alt="Mechanical keyboard"
              />
            </div>
            <div className="about-stat-pill glass-panel">
              <span className="pill-num gradient-text">12k+</span>
              <span className="pill-label">Happy Customers</span>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ CTA BANNER ══════════ */}

      <section className="cta-banner reveal">
        <div className="cta-glow-1" />
        <div className="cta-glow-2" />
        <div className="cta-content">
          <h2 className="cta-title">Ready to <span className="gradient-text">Upgrade?</span></h2>
          <p>Join 12,400+ professionals who've already transformed their workspaces with ShopEasy.</p>
          <div className="cta-actions">
            <Link to="/shop" className="btn btn-primary btn-lg">Start Shopping Now</Link>
            <Link to="/register" className="btn btn-secondary btn-lg">Create Free Account</Link>
          </div>
        </div>
      </section>

    </div>
  );
}
