import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, ArrowRight } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import RichTextRenderer from '../components/RichTextRenderer';
import DynamicIcon from '../components/DynamicIcon';

export default function AboutPage() {
  const { content } = useContent();
  const { site, home } = content;

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Trang chủ</Link>
            <span>/</span>
            <span>Giới thiệu</span>
          </div>
          <h1>Về {site.company.fullName}</h1>
          <p>{site.company.tagline}</p>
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
                  src={home.aboutPreview.image}
                  alt={site.company.fullName}
                  style={{ width: '100%', maxHeight: 420, objectFit: 'cover' }}
                />
              </div>

              <RichTextRenderer filePath="pages/gioi-thieu.txt" />

              <div id="cam-ket" style={{ marginTop: 42, paddingTop: 28, borderTop: '2px solid var(--border-color)' }}>
                <RichTextRenderer filePath="pages/cam-ket-chat-luong.txt" />
              </div>
            </div>

            <aside className="detail-sidebar">
              <div className="sidebar-box">
                <h3>Thông tin pháp lý</h3>
                <div style={{ fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div>
                    <strong>Tên đơn vị:</strong> {site.company.fullName}
                  </div>
                  <div>
                    <strong>Mã số thuế:</strong> {site.company.taxCode}
                  </div>
                  <div>
                    <strong>Năm thành lập:</strong> {site.company.foundedYear}
                  </div>
                  <div>
                    <strong>Giấy phép:</strong> {site.company.license}
                  </div>
                </div>
              </div>

              <div className="sidebar-box">
                <h3>Tại sao chọn chúng tôi?</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {home.whyChooseUs.map((w) => (
                    <div key={w.title} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                      <div
                        style={{
                          width: 36,
                          height: 36,
                          borderRadius: 8,
                          background: 'var(--brand-primary-soft)',
                          color: 'var(--brand-primary)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <DynamicIcon name={w.icon} size={18} />
                      </div>
                      <div>
                        <strong style={{ fontSize: '0.9rem', display: 'block' }}>{w.title}</strong>
                        <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{w.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="sidebar-box" style={{ background: 'var(--brand-navy)', color: '#fff' }}>
                <h3 style={{ color: '#fff', borderBottomColor: 'var(--brand-primary)' }}>
                  Cần hồ sơ năng lực?
                </h3>
                <p style={{ fontSize: '0.88rem', color: '#cbd5e1', marginTop: 0 }}>
                  Liên hệ phòng dự án để nhận Profile năng lực & bảng báo giá thiết bị PCCC mới nhất.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <Link to="/lien-he" className="btn btn-primary btn-sm">
                    Đăng ký nhận Profile <ArrowRight size={15} />
                  </Link>
                  <a
                    href={`tel:${site.contact.hotlineRaw}`}
                    className="btn btn-outline-light btn-sm"
                  >
                    <Phone size={15} /> {site.contact.hotline}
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
