import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, Copy, Mail, Phone, CheckCircle2 } from 'lucide-react';
import { useQuote } from '../context/QuoteContext';
import { useContent } from '../context/ContentContext';

export default function QuoteDrawer() {
  const { content } = useContent();
  const { site } = content;
  const { items, drawerOpen, setDrawerOpen, updateQty, removeItem, clearQuote, showToast } =
    useQuote();
  const [customer, setCustomer] = useState({ name: '', phone: '', company: '', note: '' });
  const [copied, setCopied] = useState(false);

  if (!drawerOpen) return null;

  const buildQuoteText = () => {
    const lines = [
      `YÊU CẦU BÁO GIÁ THIẾT BỊ PCCC — ${site.company.shortName}`,
      `Khách hàng: ${customer.name || '(Chưa nhập)'}`,
      `Số điện thoại: ${customer.phone || '(Chưa nhập)'}`,
      `Đơn vị / Công trình: ${customer.company || '(Chưa nhập)'}`,
      '',
      'DANH SÁCH THIẾT BỊ QUAN TÂM:',
      ...items.map(
        (item, idx) =>
          `${idx + 1}. [${item.code}] ${item.name} (${item.brand}) — SL: ${item.qty} — Giá tham khảo: ${item.price}`
      ),
      '',
      `Ghi chú thêm: ${customer.note || 'Cần tư vấn báo giá dự án & chứng chỉ CO/CQ kiểm định.'}`,
    ];
    return lines.join('\n');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildQuoteText());
      setCopied(true);
      showToast('Đã sao chép danh sách yêu cầu báo giá! Bạn có thể dán gửi qua Zalo.');
      setTimeout(() => setCopied(false), 2500);
    } catch {
      showToast('Không thể sao chép tự động, vui lòng dùng nút Gửi Email.');
    }
  };

  const handleMailto = () => {
    const subject = encodeURIComponent(
      `Yêu cầu báo giá thiết bị PCCC - ${customer.company || customer.name || 'Khách hàng'}`
    );
    const body = encodeURIComponent(buildQuoteText());
    window.location.href = `mailto:${site.contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="drawer-backdrop" onClick={() => setDrawerOpen(false)}>
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          <div>
            <strong style={{ fontSize: '1.05rem' }}>Danh sách yêu cầu báo giá</strong>
            <div style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>
              Không cần đăng nhập — xuất nội dung gửi Zalo / Email ngay
            </div>
          </div>
          <button
            type="button"
            className="icon-btn"
            style={{ background: 'rgba(255,255,255,0.12)', border: 'none', color: '#fff' }}
            onClick={() => setDrawerOpen(false)}
          >
            <X size={18} />
          </button>
        </div>

        <div className="drawer-body">
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 10px', color: 'var(--text-muted)' }}>
              <p>Chưa có thiết bị nào trong danh sách báo giá.</p>
              <p style={{ fontSize: '0.86rem' }}>
                Hãy nhấn nút <strong>+ Báo giá</strong> trên các thiết bị PCCC bạn cần dự toán.
              </p>
            </div>
          ) : (
            <>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 20 }}>
                {items.map((item) => (
                  <div
                    key={item.slug}
                    style={{
                      display: 'flex',
                      gap: 12,
                      padding: 12,
                      border: '1px solid var(--border-color)',
                      borderRadius: 10,
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{
                        width: 64,
                        height: 64,
                        borderRadius: 8,
                        objectFit: 'cover',
                        flexShrink: 0,
                      }}
                    />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: '0.75rem', color: 'var(--brand-primary)', fontWeight: 700 }}>
                        {item.code}
                      </div>
                      <div
                        style={{
                          fontSize: '0.88rem',
                          fontWeight: 600,
                          color: 'var(--brand-navy)',
                          marginBottom: 8,
                        }}
                      >
                        {item.name}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                          <button
                            type="button"
                            className="icon-btn"
                            style={{ width: 28, height: 28 }}
                            onClick={() => updateQty(item.slug, item.qty - 1)}
                          >
                            <Minus size={14} />
                          </button>
                          <span style={{ fontWeight: 700, minWidth: 22, textAlign: 'center' }}>
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            className="icon-btn"
                            style={{ width: 28, height: 28 }}
                            onClick={() => updateQty(item.slug, item.qty + 1)}
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item.slug)}
                          style={{
                            border: 'none',
                            background: 'transparent',
                            color: '#ef4444',
                            cursor: 'pointer',
                            padding: 4,
                          }}
                          aria-label="Xóa"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: 16 }}>
                <div style={{ fontWeight: 700, fontSize: '0.92rem', marginBottom: 10 }}>
                  Thông tin nhận báo giá
                </div>
                <div className="form-group">
                  <input
                    className="form-control"
                    placeholder="Họ tên của bạn"
                    value={customer.name}
                    onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <input
                    className="form-control"
                    placeholder="Số điện thoại / Zalo"
                    value={customer.phone}
                    onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <input
                    className="form-control"
                    placeholder="Tên công ty / Địa điểm công trình"
                    value={customer.company}
                    onChange={(e) => setCustomer({ ...customer, company: e.target.value })}
                  />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <textarea
                    rows={2}
                    className="form-control"
                    placeholder="Ghi chú yêu cầu thêm (VD: cần kiểm định C07, giao gấp...)"
                    value={customer.note}
                    onChange={(e) => setCustomer({ ...customer, note: e.target.value })}
                  />
                </div>
              </div>
            </>
          )}
        </div>

        {items.length > 0 && (
          <div className="drawer-footer">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <button type="button" className="btn btn-primary" onClick={handleCopy}>
                {copied ? <CheckCircle2 size={16} /> : <Copy size={16} />}
                {copied ? 'Đã sao chép nội dung báo giá!' : 'Sao chép danh sách gửi Zalo'}
              </button>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                <button type="button" className="btn btn-navy btn-sm" onClick={handleMailto}>
                  <Mail size={15} /> Gửi Email
                </button>
                <a
                  href={`tel:${site.contact.hotlineRaw}`}
                  className="btn btn-outline btn-sm"
                >
                  <Phone size={15} /> Gọi {site.contact.hotline}
                </a>
              </div>
              <button
                type="button"
                onClick={clearQuote}
                style={{
                  border: 'none',
                  background: 'transparent',
                  color: 'var(--text-muted)',
                  fontSize: '0.8rem',
                  cursor: 'pointer',
                  marginTop: 4,
                }}
              >
                Xóa toàn bộ danh sách
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
