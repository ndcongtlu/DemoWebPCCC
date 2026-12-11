import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import RichTextRenderer from '../components/RichTextRenderer';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const { content } = useContent();
  const { services, site } = content;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h1>Không tìm thấy dịch vụ</h1>
          <Link to="/dich-vu" className="btn btn-primary">
            Quay lại danh sách dịch vụ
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
            <Link to="/dich-vu">Dịch vụ PCCC</Link>
            <span>/</span>
            <span>{service.shortTitle}</span>
          </div>
          <h1>{service.title}</h1>
          <p>{service.summary}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="detail-layout">
            <div>
              <div
                style={{
                  borderRadius: 14,
                  overflow: 'hidden',
                  marginBottom: 28,
                  boxShadow: 'var(--shadow-md)',
                }}
              >
                <img
                  src={service.image}
                  alt={service.title}
                  style={{ width: '100%', maxHeight: 420, objectFit: 'cover' }}
                />
              </div>

              <RichTextRenderer filePath={service.contentFile} />
            </div>

            <aside className="detail-sidebar">
              <div className="sidebar-box">
                <h3>Các dịch vụ PCCC khác</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {services.map((s) => (
                    <Link
                      key={s.slug}
                      to={`/dich-vu/${s.slug}`}
                      style={{
                        padding: '10px 12px',
                        borderRadius: 8,
                        fontSize: '0.9rem',
                        fontWeight: s.slug === service.slug ? 700 : 500,
                        background:
                          s.slug === service.slug
                            ? 'var(--brand-primary-soft)'
                            : 'var(--surface-muted)',
                        color:
                          s.slug === service.slug
                            ? 'var(--brand-primary)'
                            : 'var(--brand-navy)',
                      }}
                    >
                      {s.title}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="sidebar-box" style={{ background: 'var(--brand-navy)', color: '#fff' }}>
                <h3 style={{ color: '#fff' }}>Tư vấn & Khảo sát miễn phí</h3>
                <p style={{ fontSize: '0.88rem', color: '#cbd5e1', marginTop: 0 }}>
                  Kỹ sư PCCC của chúng tôi sẽ liên hệ tư vấn phương án kỹ thuật và dự toán sơ bộ cho công trình của bạn.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <Link to="/lien-he" className="btn btn-primary btn-sm">
                    Yêu cầu báo giá dịch vụ <ArrowRight size={15} />
                  </Link>
                  <a
                    href={`tel:${site.contact.hotlineRaw}`}
                    className="btn btn-outline-light btn-sm"
                  >
                    <Phone size={15} /> Hotline: {site.contact.hotline}
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
