import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Plus } from 'lucide-react';
import { useQuote } from '../context/QuoteContext';

export default function ProductCard({ product }) {
  const { addToQuote } = useQuote();

  return (
    <article className="product-card">
      <Link to={`/san-pham/${product.slug}`} className="product-card-media">
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.badge && <span className="product-badge">{product.badge}</span>}
        {product.certified && (
          <span className="product-cert-badge">
            <ShieldCheck size={12} /> C07
          </span>
        )}
      </Link>

      <div className="product-card-body">
        <div className="product-meta">
          <span>{product.brand}</span>
          <span>Mã: {product.code}</span>
        </div>

        <Link to={`/san-pham/${product.slug}`} className="product-title">
          {product.name}
        </Link>

        <p className="product-desc">{product.shortDesc}</p>

        <div className="product-footer">
          <span className="product-price">{product.price}</span>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => addToQuote(product, 1)}
          >
            <Plus size={14} /> Báo giá
          </button>
        </div>
      </div>
    </article>
  );
}
