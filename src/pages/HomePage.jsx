import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Calendar,
  Phone,
  Flame,
} from 'lucide-react';
import { formatDateVN } from '../lib/contentLoader';
import { useContent } from '../context/ContentContext';
import DynamicIcon from '../components/DynamicIcon';
import ProductCard from '../components/ProductCard';

export default function HomePage() {
  const { content } = useContent();
  const { site, home, services, categories, products, projects, news } = content;
  const [slideIdx, setSlideIdx] = useState(0);
  const [activeCategory, setActiveCategory] = useState('all');

  const slides = home.heroSlides;
  const currentSlide = slides[slideIdx] || slides[0];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  const filteredProducts =
    activeCategory === 'all'
      ? products.filter((p) => p.featured).slice(0, 8)
      : products.filter((p) => p.categoryId === activeCategory).slice(0, 8);

  return (
    <>
      {/* 1. Hero Slider */}
      <section className="hero">
        <div
          className="hero-bg"
          style={{ backgroundImage: `url(${currentSlide.image})` }}
        />
        <div className="hero-overlay" />

        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">
              <Flame size={14} />
              <span>{currentSlide.badge}</span>
            </div>
            <h1 className="hero-title">{currentSlide.title}</h1>
            <p className="hero-subtitle">{currentSlide.subtitle}</p>

            <ul className="hero-highlights">
              {currentSlide.highlights.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={16} color="#FDE047" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="hero-actions">
              <Link to={currentSlide.primaryCta.path} className="btn btn-primary">
                {currentSlide.primaryCta.label}
                <ArrowRight size={17} />
              </Link>
              <Link
                to={currentSlide.secondaryCta.path}
                className="btn btn-outline-light"
              >
                {currentSlide.secondaryCta.label}
              </Link>
            </div>
          </div>
        </div>

        <div className="hero-controls">
          <div className="container hero-controls-inner">
            <div className="hero-dots">
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Slide ${idx + 1}`}
                  className={`hero-dot ${idx === slideIdx ? 'active' : ''}`}
                  onClick={() => setSlideIdx(idx)}
                />
              ))}
            </div>
            <div className="hero-arrows">
              <button
                type="button"
                className="hero-arrow"
                aria-label="Slide trước"
                onClick={() =>
                  setSlideIdx((prev) => (prev - 1 + slides.length) % slides.length)
                }
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="hero-arrow"
                aria-label="Slide tiếp theo"
                onClick={() => setSlideIdx((prev) => (prev + 1) % slides.length)}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trust Strip */}
      <section className="trust-strip">
        <div className="container">
          <div className="trust-grid">
            {home.trustStrip.map((item) => (
              <div key={item.title} className="trust-card">
                <div className="trust-icon">
                  <DynamicIcon name={item.icon} size={22} />
                </div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Danh mục Thiết bị PCCC */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="eyebrow">DANH MỤC CHỦ LỰC</div>
              <h2 className="section-title">Hệ Thống & Thiết Bị PCCC Chính Hãng</h2>
              <p className="section-subtitle">
                Phân phối đầy đủ thiết bị báo cháy, chữa cháy khí sạch, bơm chữa cháy, Sprinkler và bình chữa cháy có tem kiểm định C07.
              </p>
            </div>
            <Link to="/san-pham" className="btn btn-outline">
              Xem tất cả thiết bị <ArrowRight size={16} />
            </Link>
          </div>

          <div className="cat-grid">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/san-pham?category=${cat.id}`}
                className="cat-card"
              >
                <div className="cat-card-img">
                  <img src={cat.image} alt={cat.name} loading="lazy" />
                </div>
                <div className="cat-card-body">
                  <h3>{cat.name}</h3>
                  <p>{cat.description}</p>
                  <span className="cat-card-link">
                    Xem danh mục <ArrowRight size={15} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Sản phẩm nổi bật có Tab lọc nhanh */}
      <section className="section section-muted">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="eyebrow">THIẾT BỊ TIÊU BIỂU</div>
              <h2 className="section-title">Sản Phẩm PCCC Được Tin Dùng</h2>
            </div>
            <Link to="/san-pham" className="btn btn-navy btn-sm">
              Kho thiết bị ({products.length}) <ArrowRight size={15} />
            </Link>
          </div>

          <div className="filter-tabs">
            <button
              type="button"
              className={`filter-tab ${activeCategory === 'all' ? 'active' : ''}`}
              onClick={() => setActiveCategory('all')}
            >
              Tất cả nổi bật
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`filter-tab ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.shortName}
              </button>
            ))}
          </div>

          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Giải pháp & Dịch vụ kỹ thuật PCCC */}
      <section className="section">
        <div className="container">
          <div className="section-header-center">
            <div className="eyebrow">GIẢI PHÁP KỸ THUẬT</div>
            <h2 className="section-title">Dịch Vụ Phòng Cháy Chữa Cháy Toàn Diện</h2>
            <p className="section-subtitle">
              Đồng hành cùng chủ đầu tư từ khâu tư vấn thiết kế, xin thẩm duyệt pháp lý, thi công lắp đặt cho đến bảo trì vận hành trọn đời.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service) => (
              <article key={service.slug} className="service-card">
                <div className="service-card-top">
                  <div className="service-icon">
                    <DynamicIcon name={service.icon} size={26} />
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
                <Link
                  to={`/dich-vu/${service.slug}`}
                  className="cat-card-link"
                >
                  Xem chi tiết dịch vụ <ArrowRight size={15} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Giới thiệu doanh nghiệp + Thống kê năng lực */}
      <section className="section section-muted">
        <div className="container">
          <div className="about-split">
            <div className="about-media">
              <img
                src={home.aboutPreview.image}
                alt={site.company.fullName}
                loading="lazy"
              />
              <div className="about-badge-float">
                <strong>Hơn {new Date().getFullYear() - site.company.foundedYear} Năm</strong>
                <span>Tổng thầu tư vấn, thi công & cung ứng thiết bị PCCC toàn quốc</span>
              </div>
            </div>

            <div>
              <div className="eyebrow">{home.aboutPreview.eyebrow}</div>
              <h2 className="section-title">{home.aboutPreview.title}</h2>
              <p className="section-subtitle">{home.aboutPreview.summary}</p>

              <ul className="check-list">
                {home.aboutPreview.bullets.map((b) => (
                  <li key={b}>
                    <CheckCircle2 size={18} />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <Link to="/gioi-thieu" className="btn btn-primary">
                  Tìm hiểu hồ sơ năng lực <ArrowRight size={16} />
                </Link>
                <a
                  href={`tel:${site.contact.hotlineRaw}`}
                  className="btn btn-outline"
                >
                  <Phone size={16} /> Gọi {site.contact.hotline}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Năng lực bằng con số */}
      <section className="section section-navy">
        <div className="container">
          <div className="stats-grid">
            {home.stats.map((st) => (
              <div key={st.label} className="stat-card">
                <div className="stat-value">{st.value}</div>
                <div className="stat-label">{st.label}</div>
                <div className="stat-detail">{st.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Quy trình triển khai 6 bước chuẩn kỹ thuật */}
      <section className="section">
        <div className="container">
          <div className="section-header-center">
            <div className="eyebrow">QUY TRÌNH CHUYÊN NGHIỆP</div>
            <h2 className="section-title">6 Bước Triển Khai Hệ Thống PCCC Đạt Chuẩn</h2>
            <p className="section-subtitle">
              Kiểm soát chặt chẽ từng công đoạn để đảm bảo tiến độ bàn giao và nghiệm thu thuận lợi ngay từ lần đầu.
            </p>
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

      {/* 9. Dự án tiêu biểu */}
      <section className="section section-muted">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="eyebrow">DỰ ÁN TIÊU BIỂU</div>
              <h2 className="section-title">Công Trình Đã Triển Khai & Nghiệm Thu</h2>
            </div>
            <Link to="/du-an" className="btn btn-outline">
              Xem tất cả dự án <ArrowRight size={16} />
            </Link>
          </div>

          <div className="projects-grid">
            {projects.slice(0, 4).map((project) => (
              <article key={project.slug} className="project-card">
                <Link to={`/du-an/${project.slug}`} className="project-card-media">
                  <img src={project.image} alt={project.title} loading="lazy" />
                  <span className="project-sector-pill">{project.sector}</span>
                </Link>
                <div className="project-card-body">
                  <div className="project-meta-row">
                    <span>
                      <MapPin size={14} /> {project.location}
                    </span>
                    <span>
                      <Calendar size={14} /> {project.year}
                    </span>
                    <span>Quy mô: {project.area}</span>
                  </div>
                  <Link to={`/du-an/${project.slug}`}>
                    <h3>{project.title}</h3>
                  </Link>
                  <p>{project.scope}</p>
                  <Link to={`/du-an/${project.slug}`} className="cat-card-link">
                    Xem hồ sơ dự án <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Đối tác hãng thiết bị */}
      <section className="section">
        <div className="container">
          <div className="section-header-center">
            <div className="eyebrow">THƯƠNG HIỆU ĐỐI TÁC</div>
            <h2 className="section-title">Phân Phối Chính Hãng Các Thương Hiệu Hàng Đầu</h2>
          </div>

          <div className="partners-grid">
            {home.partners.map((p) => (
              <div key={p.name} className="partner-card">
                <div className="partner-name">{p.name}</div>
                <span className="partner-origin">{p.origin}</span>
                <div className="partner-spec">{p.specialty}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Tin tức & Tiêu chuẩn PCCC */}
      <section className="section section-muted">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="eyebrow">KIẾN THỨC & PHÁP LÝ</div>
              <h2 className="section-title">Tin Tức & Tiêu Chuẩn PCCC Mới Nhất</h2>
            </div>
            <Link to="/tin-tuc" className="btn btn-outline">
              Xem tất cả bài viết <ArrowRight size={16} />
            </Link>
          </div>

          <div className="news-grid">
            {news.slice(0, 4).map((post) => (
              <article key={post.slug} className="news-card">
                <Link to={`/tin-tuc/${post.slug}`} className="news-card-img">
                  <img src={post.image} alt={post.title} loading="lazy" />
                </Link>
                <div className="news-card-body">
                  <div className="news-meta">
                    <span className="news-cat">{post.category}</span>
                    <span>{formatDateVN(post.date)}</span>
                  </div>
                  <Link to={`/tin-tuc/${post.slug}`}>
                    <h3>{post.title}</h3>
                  </Link>
                  <p>{post.excerpt}</p>
                  <Link to={`/tin-tuc/${post.slug}`} className="cat-card-link">
                    Đọc chi tiết <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. CTA Banner */}
      <section className="section">
        <div className="container">
          <div className="cta-banner">
            <div>
              <div
                className="eyebrow"
                style={{ color: '#FDE047' }}
              >
                {home.ctaBanner.badge}
              </div>
              <h2>{home.ctaBanner.title}</h2>
              <p>{home.ctaBanner.subtitle}</p>
            </div>
            <div className="cta-actions">
              <Link to="/lien-he" className="btn btn-primary">
                Gửi yêu cầu tư vấn ngay <ArrowRight size={17} />
              </Link>
              <a
                href={`tel:${site.contact.hotlineRaw}`}
                className="btn btn-outline-light"
              >
                <Phone size={17} /> Hotline: {site.contact.hotline}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
