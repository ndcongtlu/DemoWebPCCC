import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ShieldCheck, Phone, Plus, CheckCircle2, ClipboardList } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { useQuote } from '../context/QuoteContext';
import RichTextRenderer from '../components/RichTextRenderer';
import ProductCard from '../components/ProductCard';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const { content } = useContent();
  const { categories, products, site } = content;
  const product = products.find((p) => p.slug === slug);
  const { addToQuote, setDrawerOpen } = useQuote();
  const [qty, setQty] = useState(1);

  if (!product) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h1>Không tìm thấy sản phẩm</h1>
          <Link to="/san-pham" className="btn btn-primary">
            Quay lại kho thiết bị PCCC
          </Link>
        </div>
      </section>
    );
  }

  const category = categories.find((c) => c.id === product.categoryId);
  const related = products
    .filter((p) => p.categoryId === product.categoryId && p.slug !== product.slug)
    .slice(0, 4);

  return (
    <>
      <section className="page-banner" style={{ padding: '28px 0' }}>
        <div className="container">
          <div className="breadcrumb" style={{ marginBottom: 0 }}>
            <Link to="/">Trang chủ</Link>
            <span>/</span>
            <Link to="/san-pham">Thiết bị PCCC</Link>
            {category && (
              <>
                <span>/</span>
                <Link to={`/san-pham?category=${category.id}`}>{category.name}</Link>
              </>
            )}
            <span>/</span>
            <span>{product.code}</span>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 40 }}>
        <div className="container">
          <div className="product-detail-hero">
            <div className="product-detail-img">
              <img src={product.image} alt={product.name} />
            </div>

            <div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
                {product.badge && (
                  <span
                    style={{
                      background: 'var(--brand-primary)',
                      color: '#fff',
                      fontSize: '0.76rem',
                      fontWeight: 700,
                      padding: '4px 10px',
                      borderRadius: 4,
                    }}
                  >
                    {product.badge}
                  </span>
                )}
                {product.certified && (
                  <span
                    style={{
                      background: 'var(--brand-navy)',
                      color: '#fde047',
                      fontSize: '0.76rem',
                      fontWeight: 700,
                      padding: '4px 10px',
                      borderRadius: 4,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                    }}
                  >
                    <ShieldCheck size={14} /> Có tem kiểm định C07
                  </span>
                )}
              </div>

              <h1 style={{ fontSize: 'clamp(1.4rem, 2.4vw, 1.95rem)', marginBottom: 10 }}>
                {product.name}
              </h1>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 18,
                  fontSize: '0.88rem',
                  color: 'var(--text-muted)',
                  marginBottom: 16,
                }}
              >
                <span>
                  Mã SP: <strong style={{ color: 'var(--brand-navy)' }}>{product.code}</strong>
                </span>
                <span>
                  Thương hiệu: <strong style={{ color: 'var(--brand-navy)' }}>{product.brand}</strong>
                </span>
                <span>
                  Xuất xứ: <strong style={{ color: 'var(--brand-navy)' }}>{product.origin}</strong>
                </span>
              </div>

              <div
                style={{
                  fontSize: '1.55rem',
                  fontWeight: 800,
                  color: 'var(--brand-primary)',
                  padding: '12px 16px',
                  background: 'var(--brand-primary-soft)',
                  borderRadius: 10,
                  marginBottom: 18,
                }}
              >
                {product.price}
                <span style={{ display: 'block', fontSize: '0.78rem', fontWeight: 500, color: 'var(--text-muted)' }}>
                  Chiết khấu ưu đãi đặc biệt cho nhà thầu & đơn hàng dự án
                </span>
              </div>

              <p style={{ color: 'var(--text-main)', marginBottom: 18 }}>{product.shortDesc}</p>

              <ul className="check-list" style={{ margin: '0 0 22px', gap: 8 }}>
                <li>
                  <CheckCircle2 size={16} />
                  <span>Đầy đủ giấy tờ CO, CQ & biên bản kiểm định phương tiện PCCC.</span>
                </li>
                <li>
                  <CheckCircle2 size={16} />
                  <span>Giao hàng nhanh toàn quốc, hỗ trợ kỹ thuật lắp đặt & hướng dẫn nghiệm thu.</span>
                </li>
              </ul>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
                <input
                  type="number"
                  min={1}
                  max={999}
                  value={qty}
                  onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
                  className="form-control"
                  style={{ width: 84, textAlign: 'center', fontWeight: 700 }}
                  aria-label="Số lượng"
                />
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    addToQuote(product, qty);
                    setDrawerOpen(true);
                  }}
                >
                  <Plus size={17} /> Thêm vào danh sách báo giá
                </button>
                <a href={`tel:${site.contact.hotlineRaw}`} className="btn btn-navy">
                  <Phone size={16} /> {site.contact.hotline}
                </a>
              </div>
            </div>
          </div>

          <div className="detail-layout">
            <div className="form-card">
              <RichTextRenderer filePath={product.contentFile} />
            </div>

            <aside className="detail-sidebar">
              <div className="sidebar-box">
                <h3>Hỗ trợ dự án & Báo giá nhanh</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: 0 }}>
                  Cần bóc tách khối lượng theo bản vẽ hoặc hồ sơ kiểm định thiết bị?
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => {
                      addToQuote(product, qty);
                      setDrawerOpen(true);
                    }}
                  >
                    <ClipboardList size={15} /> Mở danh sách báo giá
                  </button>
                  <a
                    href={site.contact.zaloUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline btn-sm"
                  >
                    Nhắn Zalo kỹ sư tư vấn
                  </a>
                </div>
              </div>
            </aside>
          </div>

          {related.length > 0 && (
            <div style={{ marginTop: 56 }}>
              <div className="section-header" style={{ marginBottom: 24 }}>
                <h2 className="section-title" style={{ fontSize: '1.5rem' }}>
                  Thiết Bị Cùng Danh Mục
                </h2>
              </div>
              <div className="product-grid">
                {related.map((item) => (
                  <ProductCard key={item.slug} product={item} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
