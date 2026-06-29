import React from 'react';
import './SkeletonCard.css';

export default function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="skeleton skeleton-image" />
      <div className="skeleton-content">
        <div className="skeleton-tag-row">
          <div className="skeleton skeleton-category" />
          <div className="skeleton skeleton-badge" />
        </div>
        <div className="skeleton skeleton-title" />
        <div className="skeleton skeleton-title-short" />
        <div className="skeleton skeleton-stars" />
        <div className="skeleton-meta">
          <div className="skeleton skeleton-price" />
          <div className="skeleton skeleton-stock" />
        </div>
        <div className="skeleton skeleton-button" />
      </div>
    </div>
  );
}
