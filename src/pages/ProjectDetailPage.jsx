import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { MapPin, Calendar, Building2, ArrowRight } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import RichTextRenderer from '../components/RichTextRenderer';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const { content } = useContent();
  const { projects } = content;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h1>Không tìm thấy dự án</h1>
          <Link to="/du-an" className="btn btn-primary">
            Quay lại danh sách dự án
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
            <Link to="/du-an">Dự án tiêu biểu</Link>
            <span>/</span>
            <span>{project.location}</span>
          </div>
          <h1>{project.title}</h1>
          <p>{project.scope}</p>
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
                  src={project.image}
                  alt={project.title}
                  style={{ width: '100%', maxHeight: 440, objectFit: 'cover' }}
                />
              </div>
              <RichTextRenderer filePath={project.contentFile} />
            </div>

            <aside className="detail-sidebar">
              <div className="sidebar-box">
                <h3>Thông tin tổng quan</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: '0.9rem' }}>
                  <div>
                    <Building2 size={14} style={{ display: 'inline', marginRight: 6 }} />
                    <strong>Chủ đầu tư:</strong> {project.client}
                  </div>
                  <div>
                    <MapPin size={14} style={{ display: 'inline', marginRight: 6 }} />
                    <strong>Địa điểm:</strong> {project.location}
                  </div>
                  <div>
                    <Calendar size={14} style={{ display: 'inline', marginRight: 6 }} />
                    <strong>Năm bàn giao:</strong> {project.year}
                  </div>
                  <div>
                    <strong>Quy mô:</strong> {project.area}
                  </div>
                  <div>
                    <strong>Lĩnh vực:</strong> {project.sector}
                  </div>
                </div>
              </div>

              <div className="sidebar-box">
                <h3>Dự án liên quan</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {projects
                    .filter((p) => p.slug !== project.slug)
                    .map((p) => (
                      <Link
                        key={p.slug}
                        to={`/du-an/${p.slug}`}
                        style={{
                          padding: 10,
                          borderRadius: 8,
                          background: 'var(--surface-muted)',
                          fontSize: '0.88rem',
                          fontWeight: 600,
                          color: 'var(--brand-navy)',
                        }}
                      >
                        {p.title}
                      </Link>
                    ))}
                </div>
              </div>

              <Link to="/lien-he" className="btn btn-primary">
                Tư vấn cho công trình của bạn <ArrowRight size={16} />
              </Link>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
