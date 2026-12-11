import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import DynamicIcon from '../components/DynamicIcon';

export default function ServicesPage() {
  const { content } = useContent();
  const { services, home } = content;

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Trang chủ</Link>
            <span>/</span>
            <span>Giải pháp & Dịch vụ PCCC</span>
          </div>
          <h1>Giải Pháp & Dịch Vụ Kỹ Thuật PCCC</h1>
          <p>
            Cung cấp trọn gói từ tư vấn thiết kế, thẩm duyệt pháp lý, thi công lắp đặt đến bảo trì và vận hành hệ thống phòng cháy chữa cháy trên toàn quốc.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="services-grid">
            {services.map((service) => (
              <article key={service.slug} className="service-card">
                <div
                  style={{
                    borderRadius: 10,
                    overflow: 'hidden',
                    marginBottom: 18,
                    aspectRatio: '16 / 9',
                  }}
                >
                  <img
                    src={service.image}
                    alt={service.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div className="service-card-top">
                  <div className="service-icon">
                    <DynamicIcon name={service.icon} size={24} />
                  </div>
                  <span className="service-tag">{service.tag}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.summary}</p>
                <ul className="service-bullets">
                  {service.highlights.map((hl) => (
                    <li key={hl}>
                      <CheckCircle2 size={15} />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
                <Link to={`/dich-vu/${service.slug}`} className="btn btn-outline btn-sm">
                  Xem chi tiết dịch vụ <ArrowRight size={15} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <div className="section-header-center">
            <div className="eyebrow">QUY TRÌNH LÀM VIỆC</div>
            <h2 className="section-title">6 Bước Đảm Bảo Nghiệm Thu Ngay Lần Đầu</h2>
          </div>
          <div className="workflow-grid">
            {home.workflow.map((wf) => (
              <div key={wf.step} className="workflow-card">
                <div className="workflow-step">{wf.step}</div>
                <h3>{wf.title}</h3>
                <p>{wf.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
