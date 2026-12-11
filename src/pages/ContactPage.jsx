import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Send, Copy, CheckCircle2 } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { useQuote } from '../context/QuoteContext';

export default function ContactPage() {
  const { content } = useContent();
  const { site, services } = content;
  const { showToast } = useQuote();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    company: '',
    service: services[0]?.title || '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const buildSummary = () =>
    [
      `YÊU CẦU TƯ VẤN PCCC — ${site.company.shortName}`,
      `Họ tên: ${form.name}`,
      `Điện thoại: ${form.phone}`,
      `Email: ${form.email || 'Không cung cấp'}`,
      `Công ty / Công trình: ${form.company || 'Không cung cấp'}`,
      `Nhu cầu: ${form.service}`,
      `Nội dung chi tiết: ${form.message}`,
    ].join('\n');

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    showToast('Đã tạo phiếu yêu cầu tư vấn! Bạn có thể gửi Email hoặc sao chép gửi Zalo.');
  };

  const handleSendMail = () => {
    const subject = encodeURIComponent(`Yêu cầu tư vấn PCCC - ${form.name}`);
    const body = encodeURIComponent(buildSummary());
    window.location.href = `mailto:${site.contact.email}?subject=${subject}&body=${body}`;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildSummary());
      showToast('Đã sao chép nội dung yêu cầu — mở Zalo để dán và gửi ngay!');
    } catch {
      showToast('Không thể sao chép tự động.');
    }
  };

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Trang chủ</Link>
            <span>/</span>
            <span>Liên hệ</span>
          </div>
          <h1>Liên Hệ Tư Vấn & Nhận Báo Giá PCCC</h1>
          <p>
            Đội ngũ kỹ sư và phòng dự án của {site.company.shortName} luôn sẵn sàng khảo sát, tư vấn giải pháp và gửi báo giá chi tiết 24/7.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div className="form-card">
                <h2 style={{ fontSize: '1.35rem', marginBottom: 16 }}>
                  Thông Tin Liên Hệ Trực Tiếp
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14, fontSize: '0.94rem' }}>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <Phone size={18} color="var(--brand-primary)" />
                    <div>
                      <strong>Hotline Kinh doanh 24/7: </strong>
                      <a
                        href={`tel:${site.contact.hotlineRaw}`}
                        style={{ color: 'var(--brand-primary)', fontWeight: 800 }}
                      >
                        {site.contact.hotline}
                      </a>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <Phone size={18} color="var(--brand-navy)" />
                    <div>
                      <strong>Zalo tư vấn: </strong>
                      <a
                        href={site.contact.zaloUrl}
                        target="_blank"
                        rel="noreferrer"
                        style={{ color: '#0068FF', fontWeight: 700 }}
                      >
                        {site.contact.zaloPhone || site.contact.hotline}
                      </a>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <Mail size={18} color="var(--brand-primary)" />
                    <div>
                      <strong>Email: </strong>
                      <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <Clock size={18} color="var(--brand-primary)" />
                    <span>{site.contact.workingHours}</span>
                  </div>
                </div>
              </div>

              <div className="form-card">
                <h2 style={{ fontSize: '1.25rem', marginBottom: 16 }}>
                  Hệ Thống Trụ Sở & Chi Nhánh
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {site.contact.branches.map((branch) => (
                    <div
                      key={branch.name}
                      style={{
                        paddingBottom: 14,
                        borderBottom: '1px solid var(--border-color)',
                      }}
                    >
                      <strong style={{ color: 'var(--brand-navy)', display: 'block', marginBottom: 4 }}>
                        {branch.name}
                      </strong>
                      <div style={{ display: 'flex', gap: 8, fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                        <MapPin size={15} style={{ flexShrink: 0, marginTop: 3 }} />
                        <span>{branch.address}</span>
                      </div>
                      <div style={{ fontSize: '0.86rem', marginTop: 4 }}>
                        ĐT: <strong>{branch.phone}</strong> • Email: {branch.email}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="form-card">
              <h2 style={{ fontSize: '1.35rem', marginBottom: 6 }}>
                Gửi Yêu Cầu Tư Vấn / Báo Giá Dự Án
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: 0, marginBottom: 22 }}>
                Điền thông tin công trình bên dưới — website hoạt động không cần backend, phiếu yêu cầu sẽ được tổng hợp để bạn gửi ngay qua Email hoặc Zalo.
              </p>

              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="c-name">Họ và tên *</label>
                    <input
                      id="c-name"
                      required
                      className="form-control"
                      placeholder="Nguyễn Văn A"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="c-phone">Số điện thoại / Zalo *</label>
                    <input
                      id="c-phone"
                      required
                      className="form-control"
                      placeholder="09xx xxx xxx"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="c-email">Email nhận báo giá</label>
                    <input
                      id="c-email"
                      type="email"
                      className="form-control"
                      placeholder="email@congty.vn"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="c-company">Tên công ty / Công trình</label>
                    <input
                      id="c-company"
                      className="form-control"
                      placeholder="Nhà xưởng KCN / Tòa nhà..."
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="c-service">Hạng mục cần tư vấn</label>
                  <select
                    id="c-service"
                    className="form-control"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                  >
                    {services.map((s) => (
                      <option key={s.slug} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                    <option value="Mua vật tư / thiết bị PCCC chính hãng">
                      Mua vật tư / thiết bị PCCC chính hãng
                    </option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="c-msg">Mô tả sơ bộ nhu cầu *</label>
                  <textarea
                    id="c-msg"
                    required
                    rows={4}
                    className="form-control"
                    placeholder="Diện tích công trình, số tầng, loại thiết bị hoặc tiến độ mong muốn..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  <Send size={16} /> Tạo phiếu yêu cầu tư vấn
                </button>
              </form>

              {submitted && (
                <div
                  style={{
                    marginTop: 20,
                    padding: 18,
                    borderRadius: 10,
                    background: '#f0fdf4',
                    border: '1px solid #86efac',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      color: '#166534',
                      fontWeight: 700,
                      marginBottom: 8,
                    }}
                  >
                    <CheckCircle2 size={18} />
                    <span>Phiếu yêu cầu của bạn đã sẵn sàng!</span>
                  </div>
                  <p style={{ fontSize: '0.86rem', color: '#166534', margin: '0 0 12px' }}>
                    Chọn gửi nhanh qua Email hoặc sao chép nội dung để gửi trực tiếp qua Zalo kỹ sư:
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                    <button type="button" className="btn btn-primary btn-sm" onClick={handleSendMail}>
                      <Mail size={15} /> Gửi qua Email ngay
                    </button>
                    <button type="button" className="btn btn-navy btn-sm" onClick={handleCopy}>
                      <Copy size={15} /> Sao chép nội dung
                    </button>
                    <a
                      href={site.contact.zaloUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-outline btn-sm"
                    >
                      Mở Zalo ({site.contact.zaloPhone || site.contact.hotline})
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>

          {site.contact.mapEmbedUrl && (
            <div
              style={{
                marginTop: 36,
                borderRadius: 14,
                overflow: 'hidden',
                border: '1px solid var(--border-color)',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <iframe
                title="Bản đồ trụ sở PCCC Việt Nam"
                src={site.contact.mapEmbedUrl}
                width="100%"
                height="360"
                style={{ border: 0, display: 'block' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          )}
        </div>
      </section>
    </>
  );
}
