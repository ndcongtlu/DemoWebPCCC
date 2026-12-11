import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import ProductCard from '../components/ProductCard';

export default function ProductsPage() {
  const { content } = useContent();
  const { categories, products } = content;
  const [searchParams, setSearchParams] = useSearchParams();

  const activeCategory = searchParams.get('category') || 'all';
  const queryParam = searchParams.get('q') || '';
  const [localQuery, setLocalQuery] = useState(queryParam);

  const selectCategory = (catId) => {
    const next = new URLSearchParams(searchParams);
    if (catId === 'all') next.delete('category');
    else next.set('category', catId);
    setSearchParams(next);
  };

  const applySearch = (e) => {
    e.preventDefault();
    const next = new URLSearchParams(searchParams);
    if (localQuery.trim()) next.set('q', localQuery.trim());
    else next.delete('q');
    setSearchParams(next);
  };

  const clearFilters = () => {
    setLocalQuery('');
    setSearchParams({});
  };

  const filtered = useMemo(() => {
    const kw = (queryParam || localQuery).trim().toLowerCase();
    return products.filter((item) => {
      const matchCat =
        activeCategory === 'all' || item.categoryId === activeCategory;
      const matchKw =
        !kw ||
        item.name.toLowerCase().includes(kw) ||
        item.code.toLowerCase().includes(kw) ||
        item.brand.toLowerCase().includes(kw) ||
        item.shortDesc.toLowerCase().includes(kw);
      return matchCat && matchKw;
    });
  }, [products, activeCategory, queryParam, localQuery]);

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Trang chủ</Link>
            <span>/</span>
            <span>Thiết bị PCCC</span>
          </div>
          <h1>Danh Mục Thiết Bị Phòng Cháy Chữa Cháy</h1>
          <p>
            Toàn bộ vật tư, thiết bị chính hãng có đầy đủ chứng nhận xuất xứ CO, chất lượng CQ và tem kiểm định Cục Cảnh sát PCCC.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 16,
              marginBottom: 24,
            }}
          >
            <div className="filter-tabs" style={{ marginBottom: 0 }}>
              <button
                type="button"
                className={`filter-tab ${activeCategory === 'all' ? 'active' : ''}`}
                onClick={() => selectCategory('all')}
              >
                Tất cả ({products.length})
              </button>
              {categories.map((cat) => {
                const count = products.filter((p) => p.categoryId === cat.id).length;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    className={`filter-tab ${activeCategory === cat.id ? 'active' : ''}`}
                    onClick={() => selectCategory(cat.id)}
                  >
                    {cat.name} ({count})
                  </button>
                );
              })}
            </div>

            <form
              onSubmit={applySearch}
              style={{ display: 'flex', gap: 8, minWidth: 280, flex: '0 1 360px' }}
            >
              <input
                type="text"
                className="form-control"
                placeholder="Tìm theo tên, mã SP, hãng..."
                value={localQuery}
                onChange={(e) => setLocalQuery(e.target.value)}
              />
              <button type="submit" className="btn btn-navy btn-sm">
                <Search size={16} />
              </button>
            </form>
          </div>

          {(activeCategory !== 'all' || queryParam) && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                marginBottom: 20,
                fontSize: '0.88rem',
                color: 'var(--text-muted)',
              }}
            >
              <span>
                Đang hiển thị <strong>{filtered.length}</strong> thiết bị phù hợp
              </span>
              <button
                type="button"
                onClick={clearFilters}
                className="btn btn-outline btn-sm"
              >
                <X size={14} /> Xóa bộ lọc
              </button>
            </div>
          )}

          {filtered.length === 0 ? (
            <div
              style={{
                textAlign: 'center',
                padding: '60px 20px',
                background: 'var(--surface-muted)',
                borderRadius: 14,
              }}
            >
              <h3>Không tìm thấy thiết bị phù hợp</h3>
              <p style={{ color: 'var(--text-muted)' }}>
                Hãy thử từ khóa khác hoặc liên hệ Hotline để kiểm tra kho hàng trực tiếp.
              </p>
              <button type="button" className="btn btn-primary" onClick={clearFilters}>
                Xem toàn bộ sản phẩm
              </button>
            </div>
          ) : (
            <div className="product-grid">
              {filtered.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
