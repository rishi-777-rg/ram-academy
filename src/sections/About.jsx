import { Sparkles, Code2, Image, Film, Cpu, Eye } from 'lucide-react';
import { aboutData } from '../data/portfolioData';

const iconMap = { Sparkles, Code2, Image, Film, Cpu, Eye };

export default function About() {
  return (
    <section
      id="about"
      aria-label="About Rishi Gupta"
      style={{
        padding: '120px 24px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background accent */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '-200px',
          top: '50%',
          transform: 'translateY(-50%)',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(124, 58, 237, 0.04) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* Section header */}
        <div style={{ marginBottom: '72px' }}>
          <span className="section-badge" style={{ marginBottom: '20px', display: 'inline-flex' }}>
            <Sparkles size={12} />
            About Me
          </span>
          <h2
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: 'clamp(32px, 4vw, 52px)',
              fontWeight: 800,
              color: '#f1f5f9',
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
              maxWidth: '600px',
            }}
          >
            Exploring the Creative{' '}
            <span className="gradient-text">Potential of AI</span>
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 460px), 1fr))',
            gap: '60px',
            alignItems: 'start',
          }}
        >
          {/* Text content */}
          <div>
            <p
              style={{
                fontSize: '18px',
                color: '#94a3b8',
                lineHeight: 1.8,
                marginBottom: '24px',
                fontWeight: 400,
              }}
            >
              {aboutData.intro}
            </p>
            {aboutData.paragraphs.map((p, i) => (
              <p
                key={i}
                style={{
                  fontSize: '15px',
                  color: '#64748b',
                  lineHeight: 1.8,
                  marginBottom: '20px',
                }}
              >
                {p}
              </p>
            ))}

            {/* Highlight tags */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '10px',
                marginTop: '32px',
              }}
            >
              {aboutData.highlights.map((h) => {
                const Icon = iconMap[h.icon];
                return (
                  <span
                    key={h.label}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      background: 'rgba(124, 58, 237, 0.08)',
                      border: '1px solid rgba(124, 58, 237, 0.2)',
                      color: '#c4b5fd',
                      padding: '7px 14px',
                      borderRadius: '8px',
                      fontSize: '13px',
                      fontWeight: 500,
                    }}
                  >
                    {Icon && <Icon size={13} />}
                    {h.label}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Visual card */}
          <div style={{ position: 'relative' }}>
            <div
              className="glass-card"
              style={{
                borderRadius: '20px',
                padding: '40px',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Top gradient line */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '2px',
                  background: 'linear-gradient(90deg, #7c3aed, #06b6d4, #d946ef)',
                }}
              />

              <div style={{ marginBottom: '32px' }}>
                <div
                  style={{
                    fontFamily: "'Outfit', sans-serif",
                    fontSize: '14px',
                    color: '#475569',
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    marginBottom: '8px',
                  }}
                >
                  Current Focus
                </div>
                <div
                  style={{
                    fontSize: '22px',
                    fontWeight: 700,
                    color: '#f1f5f9',
                    fontFamily: "'Outfit', sans-serif",
                    lineHeight: 1.3,
                  }}
                >
                  Generative AI &<br />Visual Storytelling
                </div>
              </div>

              {/* Focus areas */}
              {[
                { label: 'AI Image Research & Experimentation', pct: 85, color: '#7c3aed' },
                { label: 'AI Video Production Workflows', pct: 70, color: '#06b6d4' },
                { label: 'Prompt Engineering & Optimization', pct: 80, color: '#d946ef' },
                { label: 'Post-Production & Polish', pct: 65, color: '#f59e0b' },
              ].map((area) => (
                <div key={area.label} style={{ marginBottom: '20px' }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: '8px',
                    }}
                  >
                    <span style={{ fontSize: '13px', color: '#94a3b8', fontWeight: 500 }}>
                      {area.label}
                    </span>
                    <span style={{ fontSize: '12px', color: '#475569' }}>{area.pct}%</span>
                  </div>
                  <div
                    style={{
                      height: '4px',
                      background: 'rgba(255,255,255,0.06)',
                      borderRadius: '2px',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        height: '100%',
                        width: `${area.pct}%`,
                        background: `linear-gradient(90deg, ${area.color}, ${area.color}88)`,
                        borderRadius: '2px',
                        transition: 'width 1s ease',
                      }}
                    />
                  </div>
                </div>
              ))}

              <div
                style={{
                  marginTop: '32px',
                  padding: '16px',
                  background: 'rgba(124, 58, 237, 0.06)',
                  borderRadius: '12px',
                  border: '1px solid rgba(124, 58, 237, 0.12)',
                }}
              >
                <div style={{ fontSize: '12px', color: '#7c3aed', fontWeight: 600, marginBottom: '4px' }}>
                  Status
                </div>
                <div style={{ fontSize: '14px', color: '#94a3b8' }}>
                  CS Student · Seeking AI Creative Internship
                </div>
              </div>
            </div>

            {/* Decorative element */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                bottom: '-20px',
                right: '-20px',
                width: '120px',
                height: '120px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(6, 182, 212, 0.1) 0%, transparent 70%)',
                zIndex: -1,
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
