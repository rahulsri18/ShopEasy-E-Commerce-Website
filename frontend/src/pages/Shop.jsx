import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import SkeletonCard from '../components/SkeletonCard';
import './Shop.css';

const CATEGORIES = ['All', 'Audio', 'Peripherals', 'Furniture', 'Displays', 'Wearables'];

const CATEGORY_ICONS = {
  All: '🌐', Audio: '🎧', Peripherals: '⌨️', Furniture: '🪑', Displays: '🖥️', Wearables: '⌚'
};

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'All';
  const initialSearch = searchParams.get('search') || '';

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState(initialSearch);

  useEffect(() => {
    setLoading(true);
    let url = 'http://localhost:8080/api/products';
    const params = [];

    if (activeCategory !== 'All') {
      params.push(`category=${activeCategory}`);
    }
    if (searchTerm.trim() !== '') {
      params.push(`search=${searchTerm.trim()}`);
    }

    if (params.length > 0) {
      url += `?${params.join('&')}`;
    }

    fetch(url)
      .then(res => {
        if (!res.ok) throw new Error('Could not fetch products');
        return res.json();
      })
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [activeCategory, searchTerm]);

  const handleCategorySelect = (category) => {
    const newParams = {};
    if (category !== 'All') {
      newParams.category = category;
    }
    if (searchTerm !== '') {
      newParams.search = searchTerm;
    }
    setSearchParams(newParams);
  };

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearchTerm(val);
    const newParams = {};
    if (activeCategory !== 'All') {
      newParams.category = activeCategory;
    }
    if (val !== '') {
      newParams.search = val;
    }
    setSearchParams(newParams);
  };

  return (
    <div className="shop-page fade-in-element">
      <div className="shop-header">
        <p className="section-eyebrow">Premium Collection</p>
        <h1 className="shop-title">Discover <span className="gradient-text">Products</span></h1>
        <p className="shop-subtitle">Find premium equipment curated for visual performance and productivity.</p>
      </div>

      <div className="shop-controls glass-panel">
        <div className="search-bar-container">
          <span className="search-icon">🔍</span>
          <input 
            type="text" 
            placeholder="Search products..." 
            value={searchTerm}
            onChange={handleSearchChange}
            className="search-input"
          />
        </div>

        <div className="category-filters">
          {CATEGORIES.map(category => (
            <button
              key={category}
              className={`category-btn ${activeCategory === category ? 'active' : ''}`}
              onClick={() => handleCategorySelect(category)}
            >
              <span>{CATEGORY_ICONS[category]}</span> {category}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="shop-products-grid">
          {Array(6).fill(0).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : products.length > 0 ? (
        <div className="shop-products-grid">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="empty-shop glass-panel">
          <span className="empty-icon">📂</span>
          <h3>No products found</h3>
          <p>Try adjusting your keyword search or checking other categories.</p>
          <button 
            className="btn btn-primary"
            onClick={() => {
              setSearchTerm('');
              setSearchParams({});
            }}
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}
