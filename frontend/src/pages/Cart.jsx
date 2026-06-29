import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { updateQuantity, removeFromCart, clearCart } from '../redux/cartSlice';
import './Cart.css';

export default function Cart() {
  const { items, totalPrice } = useSelector(state => state.cart);
  const { isAuthenticated } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleQtyChange = (id, quantity) => {
    if (quantity > 0) {
      dispatch(updateQuantity({ id, quantity }));
    }
  };

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };

  const handleClear = () => {
    dispatch(clearCart());
  };

  const handleCheckout = () => {
    if (isAuthenticated) {
      navigate('/checkout');
    } else {
      navigate('/login?redirect=checkout');
    }
  };

  if (items.length === 0) {
    return (
      <div className="cart-page empty fade-in-element">
        <div className="empty-cart-panel glass-panel">
          <span className="empty-icon">🛒</span>
          <h2>Your Cart is Empty</h2>
          <p>It looks like you haven't added any products to your cart yet. Let's find some amazing gear.</p>
          <Link to="/shop" className="btn btn-primary">Start Shopping</Link>
        </div>
      </div>
    );
  }

  const shipping = totalPrice > 150 ? 0 : 15;
  const tax = totalPrice * 0.08;
  const orderTotal = totalPrice + shipping + tax;

  return (
    <div className="cart-page fade-in-element">
      <h1 className="cart-title">Your Shopping Cart</h1>
      
      <div className="cart-layout-grid">
        <div className="cart-items-section glass-panel">
          <div className="cart-section-header">
            <h3>Cart Items ({items.length})</h3>
            <button className="clear-cart-btn" onClick={handleClear}>Clear All</button>
          </div>

          <div className="cart-items-list">
            {items.map(item => (
              <div className="cart-item-row" key={item.id}>
                <img src={item.imageUrl} alt={item.name} className="cart-item-img" />
                
                <div className="cart-item-details">
                  <Link to={`/product/${item.id}`} className="cart-item-name">{item.name}</Link>
                  <span className="cart-item-category">{item.category}</span>
                  <span className="cart-item-price">${item.price.toFixed(2)}</span>
                </div>

                <div className="cart-item-qty">
                  <button 
                    onClick={() => handleQtyChange(item.id, item.quantity - 1)} 
                    className="qty-btn"
                    disabled={item.quantity <= 1}
                  >
                    -
                  </button>
                  <span className="qty-value">{item.quantity}</span>
                  <button 
                    onClick={() => handleQtyChange(item.id, item.quantity + 1)} 
                    className="qty-btn"
                    disabled={item.quantity >= item.stock}
                  >
                    +
                  </button>
                </div>

                <div className="cart-item-subtotal">
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>

                <button className="cart-item-delete" onClick={() => handleRemove(item.id)}>
                  🗑️
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="cart-summary-section glass-panel">
          <h3>Order Summary</h3>
          
          <div className="summary-rows">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Estimated Shipping</span>
              <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div className="summary-row">
              <span>Estimated Tax (8%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <span>${orderTotal.toFixed(2)}</span>
            </div>
          </div>

          {shipping > 0 && (
            <p className="shipping-promo-text">
              Add <strong>${(150 - totalPrice).toFixed(2)}</strong> more for <strong>FREE Shipping</strong>!
            </p>
          )}

          <button className="btn btn-primary checkout-btn" onClick={handleCheckout}>
            Proceed to Checkout
          </button>
          
          <Link to="/shop" className="continue-shopping">
            ← Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
