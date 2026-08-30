import { Download, Mail, ArrowRight } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Resume() {
  return (
    <section
      id="resume"
      aria-label="Resume and internship CTA"
      style={{
        padding: '120px 24px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: '860px', margin: '0 auto', position: 'relative' }}>
        {/* Background card */}
        <div
          style={{
            background: 'linear-gradient(135deg, rgba(124,58,237,0.08) 0%, rgba(6,182,212,0.04) 100%)',
            border: '1px solid rgba(124,58,237,0.15)',
            borderRadius: '24px',
            padding: 'clamp(40px, 6vw, 72px)',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Corner decorations */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '-60px',
              right: '-60px',
              width: '200px',
              height: '200px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 70%)',
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              bottom: '-60px',
              left: '-60px',
              width: '200px',
              height: '200px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(6,182,212,0.08) 0%, transparent 70%)',
            }}
          />

          {/* Badge */}
          <span className="section-badge" style={{ marginBottom: '28px', display: 'inline-flex' }}>
            <ArrowRight size={12} />
            Opportunities
          </span>

          <h2
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: 'clamp(28px, 4vw, 48px)',
              fontWeight: 800,
              color: '#f1f5f9',
              lineHeight: 1.2,
              marginBottom: '20px',
              letterSpacing: '-0.02em',
              position: 'relative',
            }}
          >
            Looking for an opportunity to{' '}
            <span className="gradient-text">create with Generative AI.</span>
          </h2>

          <p
            style={{
              fontSize: 'clamp(15px, 2vw, 17px)',
              color: '#64748b',
              lineHeight: 1.8,
              maxWidth: '540px',
              margin: '0 auto 40px',
              position: 'relative',
            }}
          >
            I'm currently looking for an internship where I can contribute to AI-generated visual content, creative experimentation, prompt engineering and AI-powered production workflows.
          </p>

          <div
            style={{
              display: 'flex',
              gap: '16px',
              justifyContent: 'center',
              flexWrap: 'wrap',
              position: 'relative',
            }}
          >
            <a
              href={personalInfo.resumeUrl}
              download
              className="btn-primary"
              aria-label="Download Rishi Gupta's resume PDF"
            >
              <Download size={16} />
              Download Resume
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="btn-secondary"
              aria-label={`Send email to ${personalInfo.email}`}
            >
              <Mail size={16} />
              Contact Me
            </a>
          </div>

          {/* Tags */}
          <div
            style={{
              display: 'flex',
              gap: '10px',
              justifyContent: 'center',
              flexWrap: 'wrap',
              marginTop: '40px',
              paddingTop: '32px',
              borderTop: '1px solid rgba(255,255,255,0.06)',
            }}
          >
            {[
              'AI Visual Content',
              'Prompt Engineering',
              'Creative Workflows',
              'AI Video Production',
              'Generative AI',
            ].map((tag) => (
              <span
                key={tag}
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  color: '#475569',
                  padding: '6px 14px',
                  borderRadius: '100px',
                  fontSize: '12px',
                  fontWeight: 500,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
