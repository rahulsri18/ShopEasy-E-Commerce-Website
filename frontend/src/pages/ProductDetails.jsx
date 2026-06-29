import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import './ProductDetails.css';

export default function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch(`http://localhost:8080/api/products/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Product not found.');
        return res.json();
      })
      .then(data => {
        setProduct(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      dispatch(addToCart({ ...product, quantity }));
      setAdded(true);
      setTimeout(() => setAdded(false), 1500);
    }
  };

  const incrementQty = () => {
    if (product && quantity < product.stock) {
      setQuantity(prev => prev + 1);
    }
  };

  const decrementQty = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  if (loading) {
    return (
      <div className="product-details-container loading">
        <div className="details-skeleton-grid">
          <div className="skeleton details-skeleton-img"></div>
          <div className="details-skeleton-info">
            <div className="skeleton details-skeleton-title"></div>
            <div className="skeleton details-skeleton-desc"></div>
            <div className="skeleton details-skeleton-desc"></div>
            <div className="skeleton details-skeleton-desc"></div>
            <div className="skeleton details-skeleton-btn"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="product-details-container error">
        <div className="error-panel glass-panel">
          <h2>Oops! Error Occurred</h2>
          <p>{error || 'Product details not available.'}</p>
          <Link to="/shop" className="btn btn-primary">Back to Catalog</Link>
        </div>
      </div>
    );
  }

  const isOutOfStock = product.stock <= 0;

  return (
    <div className="product-details-container fade-in-element">
      <Link to="/shop" className="back-btn">← Back to Shop</Link>
      
      <div className="details-grid glass-panel">
        <div className="details-image-wrapper">
          <img src={product.imageUrl} alt={product.name} className="details-image" />
          <span className="details-tag">{product.category}</span>
        </div>

        <div className="details-info-wrapper">
          <h1 className="details-title">{product.name}</h1>
          
          <div className="details-meta-row">
            <span className="details-price">${product.price.toFixed(2)}</span>
            <span className={`details-stock ${isOutOfStock ? 'out-of-stock' : 'in-stock'}`}>
              {isOutOfStock ? 'Sold Out' : `${product.stock} items remaining`}
            </span>
          </div>

          <p className="details-description">{product.description}</p>

          {!isOutOfStock && (
            <div className="qty-selector-container">
              <label>Quantity</label>
              <div className="qty-controls">
                <button onClick={decrementQty} className="qty-btn" disabled={quantity <= 1}>-</button>
                <span className="qty-value">{quantity}</span>
                <button onClick={incrementQty} className="qty-btn" disabled={quantity >= product.stock}>+</button>
              </div>
            </div>
          )}

          <button 
            className={`btn ${added ? 'btn-secondary added' : 'btn-primary'} details-add-btn`}
            onClick={handleAddToCart}
            disabled={isOutOfStock}
          >
            {isOutOfStock ? 'Out of Stock' : added ? 'Added to Cart! ✓' : 'Add to Shopping Cart'}
          </button>

          <div className="shipping-highlights">
            <div className="highlight-item">
              <span className="icon">🚀</span>
              <div>
                <strong>Express Shipping</strong>
                <p>Delivered within 2-4 business days.</p>
              </div>
            </div>
            <div className="highlight-item">
              <span className="icon">🔒</span>
              <div>
                <strong>Secure Checkout</strong>
                <p>Card tokens processed securely with Stripe.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
