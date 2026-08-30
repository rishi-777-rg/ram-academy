import { useState, useCallback } from 'react';
import { X, ArrowUpRight, Film, Layers, ExternalLink, Play } from 'lucide-react';
import { portfolioProjects, filterCategories } from '../data/portfolioData';

// ─── PROJECT MODAL ──────────────────────────────────────────
function ProjectModal({ project, onClose }) {
  if (!project) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') onClose();
  };

  return (
    <div
      className="modal-backdrop"
      onClick={handleBackdropClick}
      onKeyDown={handleKeyDown}
      role="dialog"
      aria-modal="true"
      aria-label={`Project: ${project.title}`}
      tabIndex={-1}
    >
      <div
        className="glass-card"
        style={{
          borderRadius: '20px',
          maxWidth: '820px',
          width: '100%',
          maxHeight: '90vh',
          overflow: 'auto',
          position: 'relative',
          animation: 'fadeInUp 0.3s ease',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close project modal"
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            zIndex: 20,
            background: 'rgba(0,0,0,0.6)',
            border: '1px solid rgba(255,255,255,0.15)',
            color: '#f1f5f9',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.2s',
          }}
        >
          <X size={18} />
        </button>

        {/* Media container: Video or Image */}
        <div
          style={{
            position: 'relative',
            overflow: 'hidden',
            borderRadius: '20px 20px 0 0',
            background: '#0a0e1a',
            minHeight: '340px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {project.isVideo && project.videoSrc ? (
            <video
              src={project.videoSrc}
              poster={project.image}
              controls
              autoPlay
              loop
              playsInline
              style={{
                width: '100%',
                maxHeight: '440px',
                objectFit: 'contain',
                background: '#000',
              }}
            />
          ) : (
            <img
              src={project.image}
              alt={`AI-generated: ${project.title}`}
              loading="lazy"
              style={{
                width: '100%',
                maxHeight: '420px',
                objectFit: 'cover',
              }}
            />
          )}

          {/* Badge overlays */}
          <div
            style={{
              position: 'absolute',
              bottom: '16px',
              left: '20px',
              display: 'flex',
              gap: '8px',
              zIndex: 10,
            }}
          >
            {project.filterCategories.slice(1).map((cat) => (
              <span
                key={cat}
                style={{
                  background: 'rgba(124,58,237,0.9)',
                  color: '#e9d5ff',
                  padding: '4px 12px',
                  borderRadius: '100px',
                  fontSize: '11px',
                  fontWeight: 600,
                  backdropFilter: 'blur(4px)',
                }}
              >
                {cat}
              </span>
            ))}
            {project.isVideo && (
              <span
                style={{
                  background: 'rgba(6,182,212,0.9)',
                  color: '#cffafe',
                  padding: '4px 12px',
                  borderRadius: '100px',
                  fontSize: '11px',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  backdropFilter: 'blur(4px)',
                }}
              >
                <Film size={12} /> AI Video
              </span>
            )}
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: '32px' }}>
          <div
            style={{
              display: 'inline-block',
              background: 'rgba(6,182,212,0.1)',
              border: '1px solid rgba(6,182,212,0.2)',
              color: '#22d3ee',
              padding: '3px 12px',
              borderRadius: '100px',
              fontSize: '11px',
              fontWeight: 600,
              marginBottom: '14px',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
            }}
          >
            {project.status}
          </div>

          <h3
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: '26px',
              fontWeight: 800,
              color: '#f1f5f9',
              marginBottom: '16px',
              lineHeight: 1.2,
            }}
          >
            {project.title}
          </h3>

          <p style={{ fontSize: '15px', color: '#94a3b8', lineHeight: 1.8, marginBottom: '28px' }}>
            {project.longDescription}
          </p>

          {/* Workflow */}
          <div
            style={{
              background: 'rgba(0,0,0,0.3)',
              borderRadius: '12px',
              padding: '20px',
              marginBottom: '28px',
              border: '1px solid rgba(255,255,255,0.06)',
            }}
          >
            <div style={{ fontSize: '11px', color: '#7c3aed', fontWeight: 600, marginBottom: '8px', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Workflow & Creation Process
            </div>
            <div style={{ fontSize: '13px', color: '#94a3b8', lineHeight: 1.6 }}>
              {project.workflow}
            </div>
          </div>

          {/* Tools */}
          <div>
            <div style={{ fontSize: '11px', color: '#475569', fontWeight: 600, marginBottom: '12px', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Tools & Models Used
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {project.tools.map((tool) => (
                <span key={tool} className="skill-tag">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── PROJECT CARD ────────────────────────────────────────────
function ProjectCard({ project, onOpen }) {
  return (
    <article
      className="project-card glass-card"
      style={{
        borderRadius: '16px',
        overflow: 'hidden',
        transition: 'all 0.35s ease',
        cursor: 'pointer',
        position: 'relative',
      }}
      onClick={() => onOpen(project)}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onOpen(project)}
      tabIndex={0}
      role="button"
      aria-label={`View project: ${project.title}`}
    >
      {/* Thumbnail */}
      <div style={{ position: 'relative', overflow: 'hidden', height: '220px' }}>
        <img
          className="project-img"
          src={project.image}
          alt={`AI-generated: ${project.title} — ${project.description}`}
          loading="lazy"
          style={{ width: '100%', height: '220px', objectFit: 'cover', display: 'block' }}
        />

        {/* Hover overlay */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(8,11,18,0.65)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: 0,
            transition: 'opacity 0.3s ease',
          }}
          className="card-overlay"
        >
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              background: 'rgba(124,58,237,0.9)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {project.isVideo ? <Play size={22} color="white" style={{ marginLeft: '2px' }} /> : <ExternalLink size={20} color="white" />}
          </div>
        </div>

        {/* Category badge */}
        <div
          style={{
            position: 'absolute',
            top: '14px',
            left: '14px',
            background: 'rgba(8,11,18,0.85)',
            border: '1px solid rgba(255,255,255,0.08)',
            color: '#94a3b8',
            padding: '4px 10px',
            borderRadius: '100px',
            fontSize: '11px',
            fontWeight: 600,
          }}
        >
          {project.category}
        </div>

        {project.isVideo && (
          <div
            style={{
              position: 'absolute',
              top: '14px',
              right: '14px',
              background: 'rgba(6,182,212,0.85)',
              color: '#cffafe',
              padding: '4px 10px',
              borderRadius: '100px',
              fontSize: '11px',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            <Film size={10} /> Video
          </div>
        )}
      </div>

      {/* Content */}
      <div style={{ padding: '20px 22px 22px' }}>
        <div
          style={{
            fontSize: '11px',
            color: '#06b6d4',
            fontWeight: 600,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            marginBottom: '8px',
          }}
        >
          {project.status}
        </div>
        <h3
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: '17px',
            fontWeight: 700,
            color: '#f1f5f9',
            marginBottom: '10px',
            lineHeight: 1.3,
          }}
        >
          {project.title}
        </h3>
        <p style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.6, marginBottom: '18px' }}>
          {project.description}
        </p>

        {/* Tools */}
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '18px' }}>
          {project.tools.map((tool) => (
            <span
              key={tool}
              style={{
                background: 'rgba(124,58,237,0.08)',
                border: '1px solid rgba(124,58,237,0.18)',
                color: '#a78bfa',
                padding: '3px 10px',
                borderRadius: '6px',
                fontSize: '11px',
                fontWeight: 500,
              }}
            >
              {tool}
            </span>
          ))}
        </div>

        <button
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            background: 'none',
            border: 'none',
            color: '#7c3aed',
            fontSize: '13px',
            fontWeight: 600,
            cursor: 'pointer',
            padding: 0,
          }}
          aria-label={`View project details: ${project.title}`}
          tabIndex={-1}
        >
          {project.isVideo ? 'Play Video & Details' : 'View Project'} <ArrowUpRight size={14} />
        </button>
      </div>

      <style>{`
        .project-card:hover .card-overlay { opacity: 1 !important; }
        .project-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 24px 60px rgba(124,58,237,0.12);
          border-color: rgba(124,58,237,0.25) !important;
        }
      `}</style>
    </article>
  );
}

// ─── PORTFOLIO SECTION ──────────────────────────────────────
export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered = portfolioProjects.filter((p) =>
    activeFilter === 'All' ? true : p.filterCategories.includes(activeFilter)
  );

  const openProject = useCallback((project) => setSelectedProject(project), []);
  const closeProject = useCallback(() => setSelectedProject(null), []);

  return (
    <section
      id="portfolio"
      aria-label="Portfolio projects"
      style={{
        padding: '120px 24px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative' }}>
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '24px',
            marginBottom: '56px',
          }}
        >
          <div>
            <span className="section-badge" style={{ marginBottom: '20px', display: 'inline-flex' }}>
              <Film size={12} />
              Portfolio Experiments
            </span>
            <h2
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: 'clamp(32px, 4vw, 52px)',
                fontWeight: 800,
                color: '#f1f5f9',
                lineHeight: 1.15,
                letterSpacing: '-0.02em',
              }}
            >
              Real AI <span className="gradient-text">Visual Experiments</span>
            </h2>
          </div>
          <p style={{ fontSize: '14px', color: '#64748b', maxWidth: '320px', textAlign: 'right' }}>
            Click any project to play AI generated video sequences & inspect generation workflows.
          </p>
        </div>

        {/* Filter buttons */}
        <div
          role="group"
          aria-label="Filter projects by category"
          style={{
            display: 'flex',
            gap: '8px',
            flexWrap: 'wrap',
            marginBottom: '48px',
          }}
        >
          {filterCategories.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${activeFilter === cat ? 'active' : ''}`}
              onClick={() => setActiveFilter(cat)}
              aria-pressed={activeFilter === cat}
              aria-label={`Filter by ${cat}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))',
            gap: '24px',
          }}
        >
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={openProject} />
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={closeProject} />
      )}
    </section>
  );
}
