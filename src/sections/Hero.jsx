import { Download, ArrowDown, Sparkles, Play } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Hero() {
  const handleScrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      aria-label="Hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: '68px',
      }}
    >
      {/* Background gradients */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(124, 58, 237, 0.15) 0%, transparent 60%)',
          pointerEvents: 'none',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '20%',
          right: '-10%',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: '10%',
          left: '-5%',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(217, 70, 239, 0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Animated grid */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
          maskImage: 'radial-gradient(ellipse 70% 80% at 50% 50%, black 40%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 80% at 50% 50%, black 40%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '80px 24px',
          width: '100%',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 560px), 1fr))',
          gap: '60px',
          alignItems: 'center',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* Left: Text content */}
        <div>
          {/* Status badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(6, 182, 212, 0.1)',
              border: '1px solid rgba(6, 182, 212, 0.25)',
              color: '#22d3ee',
              padding: '6px 16px',
              borderRadius: '100px',
              fontSize: '12px',
              fontWeight: 600,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              marginBottom: '32px',
            }}
          >
            <span
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: '#22d3ee',
                animation: 'pulse-glow 2s infinite',
              }}
            />
            {personalInfo.availability}
          </div>

          {/* Headline */}
          <h1
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: 'clamp(38px, 6vw, 72px)',
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              marginBottom: '24px',
              color: '#f1f5f9',
            }}
          >
            AI Images.{' '}
            <span className="gradient-text">AI Videos.</span>
            <br />
            Ideas into{' '}
            <span style={{ color: '#94a3b8', fontWeight: 300 }}>Visuals.</span>
          </h1>

          {/* Subheadline */}
          <p
            style={{
              fontSize: 'clamp(15px, 2vw, 18px)',
              color: '#64748b',
              lineHeight: 1.7,
              maxWidth: '520px',
              marginBottom: '40px',
            }}
          >
            {personalInfo.subtitle}
          </p>

          {/* CTAs */}
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <button
              onClick={() => handleScrollTo('#portfolio')}
              className="btn-primary"
              aria-label="View portfolio work"
            >
              <Play size={16} />
              View My Work
            </button>
            <a
              href={personalInfo.resumeUrl}
              download
              className="btn-secondary"
              aria-label="Download Resume PDF"
            >
              <Download size={16} />
              Download Resume
            </a>
          </div>

          {/* Stats row */}
          <div
            style={{
              display: 'flex',
              gap: '40px',
              marginTop: '56px',
              paddingTop: '40px',
              borderTop: '1px solid rgba(255,255,255,0.06)',
              flexWrap: 'wrap',
            }}
          >
            {[
              { value: '6+', label: 'AI Tools' },
              { value: '3+', label: 'Specializations' },
              { value: '∞', label: 'Creative Experiments' },
            ].map((stat) => (
              <div key={stat.label}>
                <div
                  style={{
                    fontFamily: "'Outfit', sans-serif",
                    fontSize: '28px',
                    fontWeight: 800,
                    color: '#f1f5f9',
                    lineHeight: 1,
                    marginBottom: '4px',
                  }}
                  className="gradient-text"
                >
                  {stat.value}
                </div>
                <div style={{ fontSize: '13px', color: '#475569', fontWeight: 500 }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Visual composition */}
        <div
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '460px',
          }}
        >
          {/* Central orb */}
          <div
            aria-hidden="true"
            className="animate-float"
            style={{
              width: '260px',
              height: '260px',
              borderRadius: '50%',
              background: 'radial-gradient(circle at 35% 35%, rgba(124, 58, 237, 0.4), rgba(6, 182, 212, 0.15) 60%, transparent)',
              border: '1px solid rgba(124, 58, 237, 0.25)',
              boxShadow: '0 0 80px rgba(124, 58, 237, 0.2), inset 0 0 40px rgba(6, 182, 212, 0.05)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
            }}
          >
            {/* Inner glow */}
            <div
              style={{
                width: '140px',
                height: '140px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(124, 58, 237, 0.5) 0%, rgba(6, 182, 212, 0.2) 60%, transparent)',
                animation: 'pulse-glow 3s ease-in-out infinite',
              }}
            />

            {/* Orbiting elements */}
            {[
              { angle: 0, color: '#7c3aed', label: 'FLUX', size: 50 },
              { angle: 72, color: '#06b6d4', label: 'Runway', size: 46 },
              { angle: 144, color: '#d946ef', label: 'SD', size: 46 },
              { angle: 216, color: '#f59e0b', label: 'Kling', size: 44 },
              { angle: 288, color: '#10b981', label: 'Pika', size: 44 },
            ].map((orb, i) => (
              <div
                key={orb.label}
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  width: `${orb.size}px`,
                  height: `${orb.size}px`,
                  borderRadius: '12px',
                  background: `rgba(${orb.color === '#7c3aed' ? '124,58,237' : orb.color === '#06b6d4' ? '6,182,212' : orb.color === '#d946ef' ? '217,70,239' : orb.color === '#f59e0b' ? '245,158,11' : '16,185,129'}, 0.15)`,
                  border: `1px solid ${orb.color}40`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '10px',
                  fontWeight: 700,
                  color: orb.color,
                  transform: `rotate(${orb.angle}deg) translateX(150px) rotate(-${orb.angle}deg)`,
                  animation: `orbit ${8 + i * 2}s linear infinite`,
                  animationDelay: `${i * -1.5}s`,
                }}
              >
                {orb.label}
              </div>
            ))}
          </div>

          {/* Floating cards around the orb */}
          <div
            aria-hidden="true"
            className="glass-card"
            style={{
              position: 'absolute',
              top: '30px',
              left: '10px',
              padding: '12px 16px',
              borderRadius: '12px',
              animation: 'float 7s ease-in-out infinite',
              animationDelay: '-2s',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Sparkles size={14} color="#7c3aed" />
              <span style={{ fontSize: '12px', color: '#94a3b8', fontWeight: 500 }}>AI Image</span>
            </div>
            <div style={{ fontSize: '18px', fontWeight: 700, color: '#f1f5f9', marginTop: '2px' }}>Generated</div>
          </div>

          <div
            aria-hidden="true"
            className="glass-card"
            style={{
              position: 'absolute',
              bottom: '60px',
              right: '0px',
              padding: '12px 16px',
              borderRadius: '12px',
              animation: 'float 8s ease-in-out infinite',
              animationDelay: '-4s',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Play size={14} color="#06b6d4" />
              <span style={{ fontSize: '12px', color: '#94a3b8', fontWeight: 500 }}>AI Video</span>
            </div>
            <div style={{ fontSize: '18px', fontWeight: 700, color: '#f1f5f9', marginTop: '2px' }}>Motion</div>
          </div>

          <div
            aria-hidden="true"
            className="glass-card"
            style={{
              position: 'absolute',
              bottom: '30px',
              left: '20px',
              padding: '10px 14px',
              borderRadius: '10px',
              animation: 'float 6s ease-in-out infinite',
              animationDelay: '-6s',
            }}
          >
            <div style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 500 }}>Prompt Engineering</div>
            <div style={{ fontSize: '13px', fontWeight: 600, color: '#a78bfa' }}>Structured + Intentional</div>
          </div>

          {/* Decorative ring */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              width: '380px',
              height: '380px',
              borderRadius: '50%',
              border: '1px dashed rgba(124, 58, 237, 0.12)',
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              width: '460px',
              height: '460px',
              borderRadius: '50%',
              border: '1px dashed rgba(6, 182, 212, 0.08)',
            }}
          />
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: 'absolute',
          bottom: '40px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          opacity: 0.4,
          animation: 'float 3s ease-in-out infinite',
        }}
        aria-hidden="true"
      >
        <span style={{ fontSize: '11px', color: '#475569', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Scroll</span>
        <ArrowDown size={16} color="#475569" />
      </div>
    </section>
  );
}
