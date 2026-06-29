import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const [added, setAdded] = useState(false);
  const cardRef = useRef(null);

  /* 3D tilt on mouse move */
  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotateX = ((y - cy) / cy) * -8;
    const rotateY = ((x - cx) / cx) * 8;
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.02)`;

    // Shine effect
    const shine = card.querySelector('.card-shine');
    if (shine) {
      const shineX = (x / rect.width) * 100;
      const shineY = (y / rect.height) * 100;
      shine.style.background = `radial-gradient(circle at ${shineX}% ${shineY}%, rgba(255,255,255,0.15) 0%, transparent 60%)`;
    }
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = `perspective(800px) rotateX(0) rotateY(0) translateY(0) scale(1)`;
    const shine = card.querySelector('.card-shine');
    if (shine) shine.style.background = 'transparent';
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    dispatch(addToCart(product));
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const isOutOfStock = product.stock <= 0;
  const isLowStock = product.stock > 0 && product.stock <= 5;

  return (
    <div
      ref={cardRef}
      className="product-card glass-panel"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Shine overlay for 3D tilt */}
      <div className="card-shine" />

      {/* Glow on hover */}
      <div className="card-hover-glow" />

      <Link to={`/product/${product.id}`} className="product-card-link">
        <div className="product-image-container">
          <img src={product.imageUrl} alt={product.name} className="product-image" loading="lazy" />
          
          {/* Category tag */}
          <span className="product-category-tag">{product.category}</span>

          {/* Out of stock overlay */}
          {isOutOfStock && <span className="oos-overlay">Out of Stock</span>}

          {/* Quick view overlay */}
          <div className="quick-view-overlay">
            <span>Quick View →</span>
          </div>

          {/* Wishlist button */}
          <button className="wishlist-btn" onClick={e => e.preventDefault()} title="Wishlist">
            ♡
          </button>
        </div>

        <div className="product-info">
          <h3 className="product-title">{product.name}</h3>

          <div className="product-meta">
            <span className="product-price">${product.price.toFixed(2)}</span>

            {isOutOfStock ? (
              <span className="product-stock-status status-out">Sold Out</span>
            ) : isLowStock ? (
              <span className="product-stock-status status-low">Only {product.stock} left!</span>
            ) : (
              <span className="product-stock-status status-in">In Stock ✓</span>
            )}
          </div>

          {/* Star rating decorative */}
          <div className="product-rating">
            {'★★★★★'.split('').map((s, i) => (
              <span key={i} className="star">{s}</span>
            ))}
            <span className="rating-count">(124)</span>
          </div>
        </div>
      </Link>

      <div className="product-actions">
        <button
          className={`btn add-to-cart-btn ${added ? 'added' : 'btn-primary'}`}
          onClick={handleAddToCart}
          disabled={isOutOfStock}
        >
          {isOutOfStock ? (
            'Sold Out'
          ) : added ? (
            <span className="added-content">
              <span className="checkmark">✓</span> Added!
            </span>
          ) : (
            <>
              <span className="cart-icon-btn">🛒</span> Add to Cart
            </>
          )}
        </button>
      </div>
    </div>
  );
}
