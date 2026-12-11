import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { formatDateVN } from '../lib/contentLoader';
import { useContent } from '../context/ContentContext';

export default function NewsPage() {
  const { content } = useContent();
  const { news } = content;
  const cats = ['Tất cả', ...Array.from(new Set(news.map((n) => n.category)))];
  const [selectedCat, setSelectedCat] = useState('Tất cả');

  const filtered =
    selectedCat === 'Tất cả'
      ? news
      : news.filter((n) => n.category === selectedCat);

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Trang chủ</Link>
            <span>/</span>
            <span>Tin tức & Tiêu chuẩn PCCC</span>
          </div>
          <h1>Tin Tức, Kiến Thức & Tiêu Chuẩn PCCC</h1>
          <p>
            Cập nhật mới nhất về quy chuẩn QCVN 06, tiêu chuẩn TCVN 3890, kinh nghiệm chọn thiết bị và hướng dẫn bảo trì hệ thống an toàn cháy nổ.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filter-tabs">
            {cats.map((c) => (
              <button
                key={c}
                type="button"
                className={`filter-tab ${selectedCat === c ? 'active' : ''}`}
                onClick={() => setSelectedCat(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="news-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
            {filtered.map((post) => (
              <article key={post.slug} className="news-card">
                <Link to={`/tin-tuc/${post.slug}`} className="news-card-img">
                  <img src={post.image} alt={post.title} />
                </Link>
                <div className="news-card-body">
                  <div className="news-meta">
                    <span className="news-cat">{post.category}</span>
                    <span>{formatDateVN(post.date)}</span>
                  </div>
                  <Link to={`/tin-tuc/${post.slug}`}>
                    <h3>{post.title}</h3>
                  </Link>
                  <p>{post.excerpt}</p>
                  <Link to={`/tin-tuc/${post.slug}`} className="cat-card-link">
                    Đọc chi tiết <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
