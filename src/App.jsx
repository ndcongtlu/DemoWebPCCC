import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ContentProvider, useContent } from './context/ContentContext';
import { QuoteProvider, useQuote } from './context/QuoteContext';
import Header from './components/Header';
import Footer from './components/Footer';
import QuoteDrawer from './components/QuoteDrawer';
import FloatingActions from './components/FloatingActions';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import NewsPage from './pages/NewsPage';
import NewsDetailPage from './pages/NewsDetailPage';
import ContactPage from './pages/ContactPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);
  return null;
}

function ToastView() {
  const { toast } = useQuote();
  if (!toast) return null;
  return <div className="toast-banner">{toast}</div>;
}

function AppShell() {
  const { content, loading, error, reloadContent } = useContent();

  useEffect(() => {
    if (!content?.site) return;
    const { company, theme } = content.site;
    document.title = `${company.shortName} — ${company.tagline}`;
    if (theme) {
      const root = document.documentElement;
      if (theme.primaryColor) root.style.setProperty('--brand-primary', theme.primaryColor);
      if (theme.primaryDark) root.style.setProperty('--brand-primary-dark', theme.primaryDark);
      if (theme.navyColor) root.style.setProperty('--brand-navy', theme.navyColor);
      if (theme.accentColor) root.style.setProperty('--brand-accent', theme.accentColor);
    }
  }, [content]);

  if (loading) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 14,
          background: '#0F1E36',
          color: '#fff',
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: '50%',
            border: '4px solid rgba(255,255,255,0.2)',
            borderTopColor: '#C8102E',
            animation: 'spin 0.8s linear infinite',
          }}
        />
        <div style={{ fontWeight: 600, fontSize: '0.96rem' }}>
          Đang đọc dữ liệu cấu hình từ các file Excel...
        </div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (error || !content) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 24,
          textAlign: 'center',
        }}
      >
        <h2 style={{ color: '#C8102E' }}>Không thể nạp dữ liệu Excel</h2>
        <p style={{ color: '#475569', maxWidth: 520 }}>{error}</p>
        <button type="button" className="btn btn-primary" onClick={reloadContent}>
          Thử tải lại
        </button>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <ScrollToTop />
      <Header />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/gioi-thieu" element={<AboutPage />} />
          <Route path="/dich-vu" element={<ServicesPage />} />
          <Route path="/dich-vu/:slug" element={<ServiceDetailPage />} />
          <Route path="/san-pham" element={<ProductsPage />} />
          <Route path="/san-pham/:slug" element={<ProductDetailPage />} />
          <Route path="/du-an" element={<ProjectsPage />} />
          <Route path="/du-an/:slug" element={<ProjectDetailPage />} />
          <Route path="/tin-tuc" element={<NewsPage />} />
          <Route path="/tin-tuc/:slug" element={<NewsDetailPage />} />
          <Route path="/lien-he" element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer />
      <QuoteDrawer />
      <FloatingActions />
      <ToastView />
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <ContentProvider>
        <QuoteProvider>
          <AppShell />
        </QuoteProvider>
      </ContentProvider>
    </HashRouter>
  );
}
