import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, ArrowRight } from 'lucide-react';
import { useContent } from '../context/ContentContext';

export default function ProjectsPage() {
  const { content } = useContent();
  const { projects } = content;
  const sectors = ['Tất cả', ...Array.from(new Set(projects.map((p) => p.sector)))];
  const [selectedSector, setSelectedSector] = useState('Tất cả');

  const filtered =
    selectedSector === 'Tất cả'
      ? projects
      : projects.filter((p) => p.sector === selectedSector);

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Trang chủ</Link>
            <span>/</span>
            <span>Dự án tiêu biểu</span>
          </div>
          <h1>Dự Án Tiêu Biểu Đã Triển Khai</h1>
          <p>
            Hàng trăm công trình nhà xưởng, cao ốc văn phòng, chung cư, kho logistics và trung tâm dữ liệu đã được PCCC Việt Nam thi công và nghiệm thu đạt chuẩn trên toàn quốc.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filter-tabs">
            {sectors.map((sec) => (
              <button
                key={sec}
                type="button"
                className={`filter-tab ${selectedSector === sec ? 'active' : ''}`}
                onClick={() => setSelectedSector(sec)}
              >
                {sec}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {filtered.map((project) => (
              <article key={project.slug} className="project-card">
                <Link to={`/du-an/${project.slug}`} className="project-card-media">
                  <img src={project.image} alt={project.title} />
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
                    Xem chi tiết dự án <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
