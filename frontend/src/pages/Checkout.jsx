import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { clearCart } from '../redux/cartSlice';
import './Checkout.css';

export default function Checkout() {
  const { items, totalPrice } = useSelector(state => state.cart);
  const { token, user } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zip, setZip] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');

  const [paymentLoading, setPaymentLoading] = useState(false);
  const [clientSecret, setClientSecret] = useState(null);
  const [paymentIntentId, setPaymentIntentId] = useState(null);
  const [orderSuccess, setOrderSuccess] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (!token) return;
    if (items.length === 0 && !orderSuccess) {
      navigate('/shop');
      return;
    }

    // Call create-payment-intent to verify API connection
    fetch('http://localhost:8080/api/payment/create-payment-intent', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        items: items.map(item => ({ productId: item.id, quantity: item.quantity }))
      })
    })
      .then(res => {
        if (!res.ok) throw new Error('Payment initialization failed');
        return res.json();
      })
      .then(data => {
        setClientSecret(data.clientSecret);
        setPaymentIntentId(data.paymentIntentId);
      })
      .catch(err => {
        console.error(err);
        setErrorMessage('Unable to initialize payment gateway. Proceeding with offline transaction mode.');
      });
  }, [items, token, navigate]);

  const handlePay = (e) => {
    e.preventDefault();

    if (!address || !city || !zip || !cardName || !cardNumber || !cardExpiry || !cardCvc) {
      setErrorMessage('Please fill out all billing and payment details.');
      return;
    }

    setPaymentLoading(true);
    setErrorMessage('');

    // Simulate Stripe payment processing delay
    setTimeout(() => {
      const shippingAddress = `${address}, ${city}, ZIP: ${zip}`;
      const mockIntentId = paymentIntentId || `pi_sim_${Math.random().toString(36).substr(2, 9)}`;

      fetch('http://localhost:8080/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          shippingAddress,
          stripePaymentIntentId: mockIntentId,
          items: items.map(item => ({ productId: item.id, quantity: item.quantity }))
        })
      })
        .then(res => {
          if (!res.ok) {
            return res.text().then(text => { throw new Error(text); });
          }
          return res.json();
        })
        .then(order => {
          setOrderSuccess(order);
          dispatch(clearCart());
          setPaymentLoading(false);
        })
        .catch(err => {
          setErrorMessage(`Order processing failed: ${err.message}`);
          setPaymentLoading(false);
        });
    }, 2000);
  };

  if (orderSuccess) {
    return (
      <div className="checkout-page success fade-in-element">
        <div className="success-panel glass-panel">
          <div className="success-check-icon">✓</div>
          <h2>Payment Completed Successfully!</h2>
          <p className="order-number-text">Order Ref: <strong>#SE-00{orderSuccess.id}</strong></p>
          <p className="success-desc">
            Thank you for shopping with ShopEasy, <strong>{user?.username}</strong>. A confirmation email and shipping details have been sent to <strong>{user?.email}</strong>.
          </p>

          <div className="order-summary-box">
            <h4>Shipping Destination</h4>
            <p>{orderSuccess.shippingAddress}</p>
            <div className="price-row">
              <span>Paid Amount:</span>
              <span className="amt">${orderSuccess.totalAmount.toFixed(2)}</span>
            </div>
          </div>

          <div className="success-actions">
            <Link to="/shop" className="btn btn-primary">Continue Shopping</Link>
            <Link to="/" className="btn btn-secondary">Go Home</Link>
          </div>
        </div>
      </div>
    );
  }

  const shipping = totalPrice > 150 ? 0 : 15;
  const tax = totalPrice * 0.08;
  const orderTotal = totalPrice + shipping + tax;

  return (
    <div className="checkout-page fade-in-element">
      <h1 className="checkout-title">Secure Checkout</h1>

      {errorMessage && <div className="checkout-error-banner">{errorMessage}</div>}

      <div className="checkout-grid">
        <form onSubmit={handlePay} className="checkout-form glass-panel">
          <div className="form-section">
            <h3>1. Shipping Address</h3>
            <div className="input-group">
              <label>Street Address</label>
              <input 
                type="text" 
                value={address} 
                onChange={e => setAddress(e.target.value)} 
                placeholder="123 Creative Street" 
                required 
              />
            </div>
            <div className="input-row">
              <div className="input-group">
                <label>City</label>
                <input 
                  type="text" 
                  value={city} 
                  onChange={e => setCity(e.target.value)} 
                  placeholder="San Francisco" 
                  required 
                />
              </div>
              <div className="input-group">
                <label>ZIP Code</label>
                <input 
                  type="text" 
                  value={zip} 
                  onChange={e => setZip(e.target.value)} 
                  placeholder="94103" 
                  required 
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>2. Payment Details (Stripe Demo)</h3>
            <div className="input-group">
              <label>Cardholder Name</label>
              <input 
                type="text" 
                value={cardName} 
                onChange={e => setCardName(e.target.value)} 
                placeholder="Jane Doe" 
                required 
              />
            </div>
            <div className="input-group">
              <label>Card Number</label>
              <input 
                type="text" 
                value={cardNumber} 
                onChange={e => setCardNumber(e.target.value)} 
                placeholder="4242 4242 4242 4242" 
                required 
              />
            </div>
            <div className="input-row">
              <div className="input-group">
                <label>Expiration Date</label>
                <input 
                  type="text" 
                  value={cardExpiry} 
                  onChange={e => setCardExpiry(e.target.value)} 
                  placeholder="MM/YY" 
                  required 
                />
              </div>
              <div className="input-group">
                <label>CVC</label>
                <input 
                  type="text" 
                  value={cardCvc} 
                  onChange={e => setCardCvc(e.target.value)} 
                  placeholder="123" 
                  required 
                />
              </div>
            </div>
          </div>

          <button 
            type="submit" 
            className="btn btn-primary pay-btn" 
            disabled={paymentLoading}
          >
            {paymentLoading ? (
              <span className="pay-loader">
                <span className="spinner"></span> Processing Secured Payment...
              </span>
            ) : `Authorize Payment – $${orderTotal.toFixed(2)}`}
          </button>
        </form>

        <div className="checkout-summary glass-panel">
          <h3>Items in Order</h3>
          <div className="checkout-items-list">
            {items.map(item => (
              <div className="checkout-item" key={item.id}>
                <div className="item-left">
                  <strong>{item.name}</strong>
                  <span>Qty: {item.quantity}</span>
                </div>
                <span className="item-price">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="checkout-price-calculations">
            <div className="price-line">
              <span>Subtotal</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <div className="price-line">
              <span>Shipping</span>
              <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div className="price-line">
              <span>Tax (8%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="price-line total">
              <span>Order Total</span>
              <span>${orderTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
