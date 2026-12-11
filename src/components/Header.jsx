import React, { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Phone,
  Mail,
  Clock,
  ChevronDown,
  Search,
  ClipboardList,
  Menu,
  X,
  ArrowRight,
} from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { useQuote } from '../context/QuoteContext';

export default function Header() {
  const { content } = useContent();
  const { site, services, categories } = content;
  const { totalCount, setDrawerOpen } = useQuote();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [keyword, setKeyword] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const q = keyword.trim();
    setSearchOpen(false);
    setMobileOpen(false);
    navigate(q ? `/san-pham?q=${encodeURIComponent(q)}` : '/san-pham');
  };

  return (
    <>
      {/* Topbar Hotline & Info */}
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-left">
            <span className="topbar-hotline">
              <Phone size={14} />
              <a href={`tel:${site.contact.hotlineRaw}`}>
                Hotline 24/7: {site.contact.hotline}
              </a>
            </span>
            <span className="topbar-item">
              <Mail size={14} />
              <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
            </span>
          </div>
          <div className="topbar-right">
            <span className="topbar-item">
              <Clock size={14} />
              {site.contact.workingHours}
            </span>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container header-main">
          <Link to="/" className="brand-logo" onClick={() => setMobileOpen(false)}>
            <img src={site.company.logo} alt={site.company.shortName} />
          </Link>

          <nav className="nav-desktop" aria-label="Điều hướng chính">
            {site.navigation.map((item) => {
              const dropdownItems =
                item.hasDropdown === 'services'
                  ? services.map((s) => ({
                      label: s.shortTitle || s.title,
                      path: `/dich-vu/${s.slug}`,
                    }))
                  : item.hasDropdown === 'categories'
                  ? categories.map((c) => ({
                      label: c.name,
                      path: `/san-pham?category=${c.id}`,
                    }))
                  : null;

              return (
                <div key={item.path} className="nav-item-wrap">
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    className={({ isActive }) =>
                      `nav-link ${isActive ? 'active' : ''}`
                    }
                  >
                    {item.label}
                    {dropdownItems && <ChevronDown size={15} />}
                  </NavLink>

                  {dropdownItems && (
                    <div className="nav-dropdown">
                      {dropdownItems.map((sub) => (
                        <Link
                          key={sub.path}
                          to={sub.path}
                          className="nav-dropdown-link"
                        >
                          <span>{sub.label}</span>
                          <ArrowRight size={14} />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn"
              aria-label="Tìm kiếm thiết bị PCCC"
              onClick={() => setSearchOpen((v) => !v)}
            >
              <Search size={18} />
            </button>

            <button
              type="button"
              className="icon-btn"
              aria-label="Danh sách yêu cầu báo giá"
              onClick={() => setDrawerOpen(true)}
            >
              <ClipboardList size={18} />
              {totalCount > 0 && <span className="quote-badge">{totalCount}</span>}
            </button>

            <Link to="/lien-he" className="btn btn-primary btn-sm" style={{ display: 'inline-flex' }}>
              Báo giá ngay
            </Link>

            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              aria-label="Mở menu"
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Search Dropdown Bar */}
        {searchOpen && (
          <div className="search-bar-panel">
            <div className="container">
              <form className="search-form" onSubmit={handleSearch}>
                <input
                  type="text"
                  className="search-input"
                  placeholder="Tìm thiết bị PCCC: báo cháy không dây, khí sạch HFC-227ea, bơm chữa cháy, bình ABC..."
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  autoFocus
                />
                <button type="submit" className="btn btn-primary">
                  <Search size={16} /> Tìm kiếm
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Mobile Menu */}
        {mobileOpen && (
          <nav className="mobile-nav" aria-label="Menu di động">
            {site.navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) => (isActive ? 'active' : '')}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}
