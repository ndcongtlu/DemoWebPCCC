import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { useContent } from '../context/ContentContext';

export default function Footer() {
  const { content } = useContent();
  const { site } = content;

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div
              style={{
                background: '#fff',
                display: 'inline-flex',
                padding: '8px 14px',
                borderRadius: 10,
                marginBottom: 16,
              }}
            >
              <img
                src={site.company.logo}
                alt={site.company.shortName}
                style={{ height: 38 }}
              />
            </div>
            <p style={{ fontSize: '0.9rem', marginBottom: 14, color: '#cbd5e1' }}>
              {site.footer.description}
            </p>
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 8,
                fontSize: '0.82rem',
                color: '#fde047',
                background: 'rgba(255,255,255,0.06)',
                padding: '10px 12px',
                borderRadius: 8,
              }}
            >
              <ShieldCheck size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{site.company.license}</span>
            </div>
          </div>

          <div>
            <h4>Liên kết nhanh</h4>
            <ul className="footer-links">
              {site.footer.quickLinks.map((item) => (
                <li key={item.path}>
                  <Link to={item.path}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Chính sách & Cam kết</h4>
            <ul className="footer-links">
              {site.footer.policyLinks.map((item) => (
                <li key={item.label}>
                  <Link to={item.path}>{item.label}</Link>
                </li>
              ))}
            </ul>
            <div style={{ marginTop: 18, fontSize: '0.85rem' }}>
              <div style={{ color: '#94a3b8' }}>Mã số thuế: {site.company.taxCode}</div>
              <div style={{ marginTop: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
                <Mail size={14} />
                <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
              </div>
              <div style={{ marginTop: 6, display: 'flex', alignItems: 'center', gap: 6, color: '#fde047', fontWeight: 700 }}>
                <Phone size={14} />
                <a href={`tel:${site.contact.hotlineRaw}`}>
                  Hotline: {site.contact.hotline}
                </a>
              </div>
            </div>
          </div>

          <div>
            <h4>Hệ thống văn phòng</h4>
            {site.contact.branches.map((branch) => (
              <div key={branch.name} className="footer-branch">
                <strong>{branch.name}</strong>
                <div style={{ display: 'flex', gap: 6, alignItems: 'flex-start', color: '#cbd5e1' }}>
                  <MapPin size={14} style={{ flexShrink: 0, marginTop: 4 }} />
                  <span>{branch.address}</span>
                </div>
                <div style={{ color: '#94a3b8', marginTop: 2 }}>
                  ĐT: <a href={`tel:${branch.phone.replace(/\D/g, '')}`}>{branch.phone}</a>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <span>{site.footer.copyright}</span>
          <span>Cấu hình 100% từ file trong source (Excel .xlsx / TXT / Images)</span>
        </div>
      </div>
    </footer>
  );
}
