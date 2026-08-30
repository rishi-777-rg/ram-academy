import { Lightbulb, Code2, Sparkles, SlidersHorizontal, CheckCircle, ArrowRight } from 'lucide-react';
import { workflowSteps } from '../data/portfolioData';

const iconMap = { Lightbulb, Code2, Sparkles, SlidersHorizontal, CheckCircle };

const stepColors = [
  { accent: '#7c3aed', glow: 'rgba(124,58,237,0.2)' },
  { accent: '#06b6d4', glow: 'rgba(6,182,212,0.2)' },
  { accent: '#d946ef', glow: 'rgba(217,70,239,0.2)' },
  { accent: '#f59e0b', glow: 'rgba(245,158,11,0.2)' },
  { accent: '#10b981', glow: 'rgba(16,185,129,0.2)' },
];

function WorkflowStep({ step, index, isLast }) {
  const Icon = iconMap[step.icon];
  const colors = stepColors[index];

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        position: 'relative',
        flex: 1,
        minWidth: '160px',
      }}
    >
      {/* Connector line */}
      {!isLast && (
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '40px',
            left: 'calc(50% + 40px)',
            right: 'calc(-50% + 40px)',
            height: '1px',
            background: `linear-gradient(90deg, ${colors.accent}40, transparent)`,
            zIndex: 0,
          }}
        />
      )}

      {/* Icon container */}
      <div
        style={{
          width: '80px',
          height: '80px',
          borderRadius: '20px',
          background: `rgba(${colors.accent.match(/\d+/g).join(',')}, 0.08)`,
          border: `1px solid ${colors.accent}30`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          zIndex: 1,
          marginBottom: '20px',
          boxShadow: `0 0 30px ${colors.glow}`,
          transition: 'all 0.3s ease',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '-10px',
            right: '-10px',
            width: '24px',
            height: '24px',
            borderRadius: '50%',
            background: colors.accent,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '10px',
            fontWeight: 800,
            color: 'white',
          }}
        >
          {step.number}
        </div>
        {Icon && <Icon size={28} color={colors.accent} />}
      </div>

      <h3
        style={{
          fontFamily: "'Outfit', sans-serif",
          fontSize: '16px',
          fontWeight: 700,
          color: '#f1f5f9',
          marginBottom: '10px',
          textAlign: 'center',
        }}
      >
        {step.title}
      </h3>
      <p
        style={{
          fontSize: '13px',
          color: '#475569',
          lineHeight: 1.7,
          textAlign: 'center',
          maxWidth: '180px',
        }}
      >
        {step.description}
      </p>
    </div>
  );
}

export default function Workflow() {
  return (
    <section
      id="workflow"
      aria-label="Creative workflow process"
      style={{
        padding: '120px 24px',
        background: 'linear-gradient(180deg, #080b12 0%, #0a0e1a 50%, #080b12 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '800px',
          height: '800px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(124,58,237,0.03) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <span className="section-badge" style={{ marginBottom: '20px', display: 'inline-flex' }}>
            <Sparkles size={12} />
            Process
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
            How I{' '}
            <span className="gradient-text">Create</span>
          </h2>
          <p
            style={{
              fontSize: '16px',
              color: '#64748b',
              maxWidth: '520px',
              margin: '0 auto',
              lineHeight: 1.7,
            }}
          >
            A structured approach to AI visual creation — from concept to final polished output.
          </p>
        </div>

        {/* Steps — horizontal on desktop, vertical on mobile */}
        <div
          style={{
            display: 'flex',
            gap: '16px',
            alignItems: 'flex-start',
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}
        >
          {workflowSteps.map((step, i) => (
            <WorkflowStep
              key={step.number}
              step={step}
              index={i}
              isLast={i === workflowSteps.length - 1}
            />
          ))}
        </div>

        {/* Bottom CTA card */}
        <div
          className="glass-card"
          style={{
            marginTop: '80px',
            borderRadius: '20px',
            padding: '40px',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(135deg, rgba(124,58,237,0.06) 0%, rgba(6,182,212,0.03) 100%)',
              pointerEvents: 'none',
            }}
          />
          <h3
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: '24px',
              fontWeight: 700,
              color: '#f1f5f9',
              marginBottom: '12px',
              position: 'relative',
            }}
          >
            Structure + Intention = Consistent Quality
          </h3>
          <p style={{ color: '#64748b', fontSize: '15px', maxWidth: '500px', margin: '0 auto', lineHeight: 1.7, position: 'relative' }}>
            Every AI visual experiment starts with a clear concept and ends with intentional refinement. The tools are just the medium — the thinking is the craft.
          </p>
        </div>
      </div>
    </section>
  );
}
