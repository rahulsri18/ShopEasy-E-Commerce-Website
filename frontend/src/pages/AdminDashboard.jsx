import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import './AdminDashboard.css';

export default function AdminDashboard() {
  const { user, token, isAuthenticated } = useSelector(state => state.auth);
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form State
  const [editingProduct, setEditingProduct] = useState(null); // null means adding new product
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [category, setCategory] = useState('');
  const [stock, setStock] = useState('');
  
  const [feedback, setFeedback] = useState({ message: '', isError: false });

  const isAdmin = user?.roles?.includes('ROLE_ADMIN');

  useEffect(() => {
    if (!isAuthenticated || !isAdmin) {
      navigate('/login?redirect=admin');
      return;
    }

    loadData();
  }, [isAuthenticated, isAdmin, navigate]);

  const loadData = () => {
    setLoading(true);
    
    // Fetch Products
    const fetchProducts = fetch('http://localhost:8080/api/products')
      .then(res => res.json());

    // Fetch All Orders
    const fetchOrders = fetch('http://localhost:8080/api/orders', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    }).then(res => {
      if (!res.ok) throw new Error('Failed to load orders.');
      return res.json();
    });

    Promise.all([fetchProducts, fetchOrders])
      .then(([productsData, ordersData]) => {
        setProducts(productsData);
        setOrders(ordersData);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setFeedback({ message: 'Error retrieving catalog and order logs.', isError: true });
        setLoading(false);
      });
  };

  const resetForm = () => {
    setName('');
    setDescription('');
    setPrice('');
    setImageUrl('');
    setCategory('');
    setStock('');
    setEditingProduct(null);
  };

  const handleEditClick = (product) => {
    setEditingProduct(product);
    setName(product.name);
    setDescription(product.description);
    setPrice(product.price);
    setImageUrl(product.imageUrl);
    setCategory(product.category);
    setStock(product.stock);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;

    fetch(`http://localhost:8080/api/products/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
      .then(res => {
        if (!res.ok) throw new Error('Delete failed');
        setProducts(prev => prev.filter(p => p.id !== id));
        setFeedback({ message: 'Product deleted successfully!', isError: false });
      })
      .catch(err => {
        setFeedback({ message: `Error: ${err.message}`, isError: true });
      });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !price || !category || stock === '') {
      setFeedback({ message: 'Please enter all required fields.', isError: true });
      return;
    }

    const payload = {
      name,
      description,
      price: parseFloat(price),
      imageUrl: imageUrl || 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=500',
      category,
      stock: parseInt(stock)
    };

    const url = editingProduct 
      ? `http://localhost:8080/api/products/${editingProduct.id}`
      : 'http://localhost:8080/api/products';
    
    const method = editingProduct ? 'PUT' : 'POST';

    fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(payload)
    })
      .then(res => {
        if (!res.ok) throw new Error('Save operation failed.');
        return res.json();
      })
      .then(savedProduct => {
        if (editingProduct) {
          setProducts(prev => prev.map(p => p.id === savedProduct.id ? savedProduct : p));
          setFeedback({ message: 'Product updated successfully!', isError: false });
        } else {
          setProducts(prev => [...prev, savedProduct]);
          setFeedback({ message: 'Product created successfully!', isError: false });
        }
        setShowForm(false);
        resetForm();
      })
      .catch(err => {
        setFeedback({ message: `Error: ${err.message}`, isError: true });
      });
  };

  if (!isAdmin) {
    return (
      <div className="admin-page-denied">
        <h2>Access Denied</h2>
        <p>You need administrator permissions to view this dashboard.</p>
      </div>
    );
  }

  return (
    <div className="admin-dashboard fade-in-element">
      <div className="admin-header">
        <h1>Admin Control Panel</h1>
        <p>Manage products, inventories, and browse customer orders.</p>
      </div>

      {feedback.message && (
        <div className={`feedback-alert ${feedback.isError ? 'error' : 'success'}`}>
          {feedback.message}
          <button className="close-alert-btn" onClick={() => setFeedback({ message: '', isError: false })}>×</button>
        </div>
      )}

      <div className="admin-tabs-nav">
        <button 
          className={`tab-link ${activeTab === 'products' ? 'active' : ''}`}
          onClick={() => { setActiveTab('products'); setShowForm(false); }}
        >
          Product Management
        </button>
        <button 
          className={`tab-link ${activeTab === 'orders' ? 'active' : ''}`}
          onClick={() => { setActiveTab('orders'); setShowForm(false); }}
        >
          Order Registry ({orders.length})
        </button>
      </div>

      {loading ? (
        <div className="admin-loading">
          <span className="spinner dark"></span> Loading dashboard logs...
        </div>
      ) : (
        <div className="admin-tab-content">
          
          {activeTab === 'products' && (
            <div className="products-tab-panel">
              <div className="tab-actions-header">
                <h3>Catalog Registry</h3>
                {!showForm && (
                  <button className="btn btn-primary" onClick={() => { resetForm(); setShowForm(true); }}>
                    + Add New Product
                  </button>
                )}
              </div>

              {showForm && (
                <form onSubmit={handleSubmit} className="product-admin-form glass-panel">
                  <h4>{editingProduct ? 'Edit Catalog Product' : 'Register New Product'}</h4>
                  
                  <div className="form-grid">
                    <div className="input-group">
                      <label>Product Name *</label>
                      <input type="text" value={name} onChange={e => setName(e.target.value)} required />
                    </div>

                    <div className="input-group">
                      <label>Category *</label>
                      <select value={category} onChange={e => setCategory(e.target.value)} required>
                        <option value="">Select Category</option>
                        <option value="Audio">Audio</option>
                        <option value="Peripherals">Peripherals</option>
                        <option value="Furniture">Furniture</option>
                        <option value="Displays">Displays</option>
                        <option value="Wearables">Wearables</option>
                      </select>
                    </div>

                    <div className="input-group">
                      <label>Price ($) *</label>
                      <input type="number" step="0.01" value={price} onChange={e => setPrice(e.target.value)} required />
                    </div>

                    <div className="input-group">
                      <label>Inventory Stock *</label>
                      <input type="number" value={stock} onChange={e => setStock(e.target.value)} required />
                    </div>

                    <div className="input-group full-width">
                      <label>Image URL</label>
                      <input type="text" value={imageUrl} onChange={e => setImageUrl(e.target.value)} placeholder="Unsplash link or direct image path" />
                    </div>

                    <div className="input-group full-width">
                      <label>Description</label>
                      <textarea rows="4" value={description} onChange={e => setDescription(e.target.value)} />
                    </div>
                  </div>

                  <div className="form-buttons">
                    <button type="submit" className="btn btn-primary">Save Product</button>
                    <button type="button" className="btn btn-secondary" onClick={() => { setShowForm(false); resetForm(); }}>Cancel</button>
                  </div>
                </form>
              )}

              <div className="admin-table-container glass-panel">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Image</th>
                      <th>Product</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Stock</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map(p => (
                      <tr key={p.id}>
                        <td>
                          <img src={p.imageUrl} alt={p.name} className="table-img" />
                        </td>
                        <td>
                          <strong>{p.name}</strong>
                        </td>
                        <td><span className="badge badge-primary">{p.category}</span></td>
                        <td>${p.price.toFixed(2)}</td>
                        <td>
                          <span className={`stock-level ${p.stock <= 5 ? 'critical' : ''}`}>
                            {p.stock} units
                          </span>
                        </td>
                        <td>
                          <div className="table-actions">
                            <button className="table-btn-edit" onClick={() => handleEditClick(p)}>✏️ Edit</button>
                            <button className="table-btn-delete" onClick={() => handleDelete(p.id)}>🗑️ Delete</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="orders-tab-panel">
              <h3>Customer Order Registry</h3>
              
              {orders.length === 0 ? (
                <div className="empty-registry glass-panel">
                  <p>No customer orders have been registered yet.</p>
                </div>
              ) : (
                <div className="admin-table-container glass-panel">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Address</th>
                        <th>Total Paid</th>
                        <th>Payment ID</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map(o => (
                        <tr key={o.id}>
                          <td><strong>#SE-00{o.id}</strong></td>
                          <td>
                            <div className="table-user-info">
                              <span>{o.user?.username}</span>
                              <small>{o.user?.email}</small>
                            </div>
                          </td>
                          <td><span className="table-address-txt" title={o.shippingAddress}>{o.shippingAddress}</span></td>
                          <td className="table-price">${o.totalAmount.toFixed(2)}</td>
                          <td><code>{o.stripePaymentIntentId}</code></td>
                          <td>
                            <span className="badge badge-success">
                              {o.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

        </div>
      )}
    </div>
  );
}
