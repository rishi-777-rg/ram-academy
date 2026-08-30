import { Image, Film, Layers, Cpu } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

const iconMap = { Image, Film, Layers, Cpu };

const colorMap = {
  purple: { bg: 'rgba(124, 58, 237, 0.08)', border: 'rgba(124, 58, 237, 0.2)', icon: '#a78bfa', glow: 'rgba(124,58,237,0.15)' },
  cyan:   { bg: 'rgba(6, 182, 212, 0.08)',  border: 'rgba(6, 182, 212, 0.2)',  icon: '#22d3ee', glow: 'rgba(6,182,212,0.15)' },
  pink:   { bg: 'rgba(217, 70, 239, 0.08)', border: 'rgba(217, 70, 239, 0.2)', icon: '#e879f9', glow: 'rgba(217,70,239,0.15)' },
  amber:  { bg: 'rgba(245, 158, 11, 0.08)', border: 'rgba(245, 158, 11, 0.2)', icon: '#fbbf24', glow: 'rgba(245,158,11,0.15)' },
};

function SkillCard({ category }) {
  const Icon = iconMap[category.icon];
  const colors = colorMap[category.color];

  return (
    <div
      className="glass-card glass-card-hover"
      style={{
        borderRadius: '16px',
        padding: '28px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Top accent line */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '60px',
          height: '2px',
          background: colors.icon,
        }}
      />

      {/* Icon + title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '24px' }}>
        <div
          style={{
            width: '44px',
            height: '44px',
            borderRadius: '10px',
            background: colors.bg,
            border: `1px solid ${colors.border}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: `0 0 20px ${colors.glow}`,
          }}
        >
          {Icon && <Icon size={20} color={colors.icon} />}
        </div>
        <div>
          <h3
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: '15px',
              fontWeight: 700,
              color: '#f1f5f9',
              lineHeight: 1.2,
            }}
          >
            {category.title}
          </h3>
          <div style={{ fontSize: '11px', color: '#475569', fontWeight: 500, marginTop: '2px' }}>
            Tools & Areas
          </div>
        </div>
      </div>

      {/* Skills grid */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {category.skills.map((skill) => (
          <span key={skill} className="skill-tag">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      aria-label="Skills and tools"
      style={{
        padding: '120px 24px',
        background: 'linear-gradient(180deg, #080b12 0%, #0a0e1a 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background grid */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(124,58,237,0.04) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative' }}>
        {/* Header */}
        <div style={{ marginBottom: '72px', maxWidth: '600px' }}>
          <span className="section-badge" style={{ marginBottom: '20px', display: 'inline-flex' }}>
            <Cpu size={12} />
            Toolkit
          </span>
          <h2
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: 'clamp(32px, 4vw, 52px)',
              fontWeight: 800,
              color: '#f1f5f9',
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
              marginBottom: '16px',
            }}
          >
            Tools &{' '}
            <span className="gradient-text">Specializations</span>
          </h2>
          <p style={{ fontSize: '15px', color: '#64748b', lineHeight: 1.7 }}>
            A growing toolkit across AI image generation, AI video production, post-production and technical pipelines. These are areas of active exploration and experimentation.
          </p>
        </div>

        {/* Skills grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '20px',
          }}
        >
          {skillCategories.map((category) => (
            <SkillCard key={category.id} category={category} />
          ))}
        </div>

        {/* Disclaimer */}
        <p
          style={{
            textAlign: 'center',
            marginTop: '40px',
            fontSize: '13px',
            color: '#334155',
            fontStyle: 'italic',
          }}
        >
          * Portfolio projects demonstrate practical usage of these tools and areas.
        </p>
      </div>
    </section>
  );
}
