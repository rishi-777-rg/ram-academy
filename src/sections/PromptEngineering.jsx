import { Code2, Tag, Lightbulb } from 'lucide-react';
import { promptShowcase } from '../data/portfolioData';

export default function PromptEngineering() {
  return (
    <section
      id="prompt-engineering"
      aria-label="Prompt Engineering showcase"
      style={{
        padding: '120px 24px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse 60% 50% at 30% 60%, rgba(6,182,212,0.04) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '72px' }}>
          <span className="section-badge" style={{ marginBottom: '20px', display: 'inline-flex' }}>
            <Code2 size={12} />
            Prompt Engineering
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
            Prompts as{' '}
            <span className="gradient-text">Creative Direction</span>
          </h2>
          <p style={{ fontSize: '16px', color: '#64748b', maxWidth: '540px', margin: '0 auto', lineHeight: 1.7 }}>
            Effective prompt engineering is structured thinking — not longer text. Each element of a prompt serves a specific visual purpose.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))',
            gap: '40px',
            alignItems: 'start',
          }}
        >
          {/* Prompt card */}
          <div>
            <div style={{ marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Code2 size={14} color="#7c3aed" />
              <span style={{ fontSize: '12px', color: '#7c3aed', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                Sample Prompt
              </span>
            </div>
            <div className="prompt-block">
              <div style={{ marginBottom: '12px', display: 'flex', gap: '6px' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444', display: 'inline-block' }} />
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#f59e0b', display: 'inline-block' }} />
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10b981', display: 'inline-block' }} />
              </div>
              <span style={{ color: '#94a3b8', fontSize: '12px' }}>// AI Image Prompt</span>
              <br /><br />
              {promptShowcase.prompt.split(', ').map((part, i) => (
                <span key={i}>
                  <span style={{
                    color: i % 3 === 0 ? '#86efac' : i % 3 === 1 ? '#7dd3fc' : '#f9a8d4',
                  }}>
                    {part}
                  </span>
                  {i < promptShowcase.prompt.split(', ').length - 1 ? (
                    <span style={{ color: '#475569' }}>, </span>
                  ) : null}
                </span>
              ))}
            </div>

            {/* Explanation */}
            <div
              className="glass-card"
              style={{
                borderRadius: '14px',
                padding: '20px',
                marginTop: '20px',
                display: 'flex',
                gap: '14px',
              }}
            >
              <Lightbulb size={18} color="#f59e0b" style={{ flexShrink: 0, marginTop: '2px' }} />
              <p style={{ fontSize: '14px', color: '#94a3b8', lineHeight: 1.7 }}>
                {promptShowcase.explanation}
              </p>
            </div>
          </div>

          {/* Breakdown */}
          <div>
            <div style={{ marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Tag size={14} color="#06b6d4" />
              <span style={{ fontSize: '12px', color: '#06b6d4', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                Prompt Breakdown
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {promptShowcase.breakdown.map((item, i) => {
                const colors = ['#7c3aed', '#06b6d4', '#d946ef', '#f59e0b', '#10b981'];
                return (
                  <div
                    key={item.label}
                    className="glass-card"
                    style={{
                      borderRadius: '12px',
                      padding: '16px 20px',
                      display: 'flex',
                      gap: '16px',
                      alignItems: 'flex-start',
                      borderLeft: `3px solid ${colors[i % colors.length]}`,
                    }}
                  >
                    <div style={{ minWidth: '90px' }}>
                      <span
                        style={{
                          fontSize: '11px',
                          fontWeight: 700,
                          color: colors[i % colors.length],
                          textTransform: 'uppercase',
                          letterSpacing: '0.06em',
                        }}
                      >
                        {item.label}
                      </span>
                    </div>
                    <span style={{ fontSize: '13px', color: '#94a3b8', lineHeight: 1.5 }}>
                      {item.value}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Tip box */}
            <div
              style={{
                marginTop: '24px',
                background: 'rgba(124,58,237,0.06)',
                border: '1px solid rgba(124,58,237,0.15)',
                borderRadius: '12px',
                padding: '18px 20px',
              }}
            >
              <div style={{ fontSize: '12px', color: '#7c3aed', fontWeight: 600, marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Key Principle
              </div>
              <p style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.6 }}>
                Control subject → lighting → camera → style → mood. Each prompt element eliminates ambiguity and gives the model clearer visual direction.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
