import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Calendar, Clock, User } from 'lucide-react';
import { formatDateVN } from '../lib/contentLoader';
import { useContent } from '../context/ContentContext';
import RichTextRenderer from '../components/RichTextRenderer';

export default function NewsDetailPage() {
  const { slug } = useParams();
  const { content } = useContent();
  const { news } = content;
  const post = news.find((n) => n.slug === slug);

  if (!post) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h1>Không tìm thấy bài viết</h1>
          <Link to="/tin-tuc" className="btn btn-primary">
            Quay lại chuyên mục Tin tức
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Trang chủ</Link>
            <span>/</span>
            <Link to="/tin-tuc">Tin tức & Tiêu chuẩn</Link>
            <span>/</span>
            <span>{post.category}</span>
          </div>
          <h1>{post.title}</h1>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18, marginTop: 14, fontSize: '0.86rem', color: '#e2e8f0' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Calendar size={14} /> {formatDateVN(post.date)}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <User size={14} /> {post.author}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Clock size={14} /> {post.readTime}
            </span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="detail-layout">
            <article>
              <div
                style={{
                  borderRadius: 14,
                  overflow: 'hidden',
                  marginBottom: 28,
                  boxShadow: 'var(--shadow-md)',
                }}
              >
                <img
                  src={post.image}
                  alt={post.title}
                  style={{ width: '100%', maxHeight: 420, objectFit: 'cover' }}
                />
              </div>
              <RichTextRenderer filePath={post.contentFile} />
            </article>

            <aside className="detail-sidebar">
              <div className="sidebar-box">
                <h3>Bài viết liên quan</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {news
                    .filter((n) => n.slug !== post.slug)
                    .map((item) => (
                      <Link
                        key={item.slug}
                        to={`/tin-tuc/${item.slug}`}
                        style={{
                          display: 'block',
                          padding: 12,
                          borderRadius: 8,
                          background: 'var(--surface-muted)',
                        }}
                      >
                        <div style={{ fontSize: '0.74rem', color: 'var(--brand-primary)', fontWeight: 700, marginBottom: 4 }}>
                          {item.category} • {formatDateVN(item.date)}
                        </div>
                        <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--brand-navy)' }}>
                          {item.title}
                        </div>
                      </Link>
                    ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
