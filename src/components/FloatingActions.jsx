import React, { useEffect, useState } from 'react';
import { Phone, MessageCircle, ArrowUp } from 'lucide-react';
import { useContent } from '../context/ContentContext';

export default function FloatingActions() {
  const { content } = useContent();
  const { site } = content;
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="floating-stack">
      <a
        href={site.contact.zaloUrl}
        target="_blank"
        rel="noreferrer"
        className="float-btn float-zalo"
      >
        <MessageCircle size={18} />
        <span>Zalo {site.contact.zaloPhone || ''}</span>
      </a>
      <a href={`tel:${site.contact.hotlineRaw}`} className="float-btn float-hotline">
        <Phone size={18} />
        <span>{site.contact.hotline}</span>
      </a>
      {showTop && (
        <button
          type="button"
          className="float-btn float-top"
          aria-label="Lên đầu trang"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <ArrowUp size={18} />
        </button>
      )}
    </div>
  );
}
