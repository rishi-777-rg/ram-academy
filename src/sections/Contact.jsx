import { Mail, Send, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { personalInfo } from '../data/portfolioData';

function LinkedinIcon({ size = 16, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GithubIcon({ size = 16, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      aria-label="Contact information"
      style={{
        padding: '120px 24px 80px',
        background: 'linear-gradient(180deg, #080b12 0%, #06080e 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <span className="section-badge" style={{ marginBottom: '20px', display: 'inline-flex' }}>
            <Mail size={12} />
            Get In Touch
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
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p style={{ fontSize: '16px', color: '#64748b', maxWidth: '520px', margin: '0 auto', lineHeight: 1.7 }}>
            Interested in AI creative collaboration or offering an internship opportunity? Reach out directly.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '20px',
            maxWidth: '960px',
            margin: '0 auto',
          }}
        >
          {/* Email card */}
          <div
            className="glass-card glass-card-hover"
            style={{
              borderRadius: '16px',
              padding: '28px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '10px',
                  background: 'rgba(124, 58, 237, 0.1)',
                  border: '1px solid rgba(124, 58, 237, 0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '20px',
                }}
              >
                <Mail size={20} color="#a78bfa" />
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#f1f5f9', marginBottom: '6px' }}>Email</h3>
              <p style={{ fontSize: '13px', color: '#64748b', wordBreak: 'break-all', marginBottom: '20px' }}>
                {personalInfo.email}
              </p>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <a
                href={`mailto:${personalInfo.email}`}
                className="btn-primary"
                style={{ padding: '8px 16px', fontSize: '12px', flex: 1, justifyContent: 'center' }}
                aria-label="Send email"
              >
                <Send size={12} /> Send Email
              </a>
              <button
                onClick={handleCopyEmail}
                className="btn-secondary"
                style={{ padding: '8px 12px', fontSize: '12px' }}
                title="Copy email address"
                aria-label="Copy email address"
              >
                {copied ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
              </button>
            </div>
          </div>

          {/* LinkedIn card */}
          <div
            className="glass-card glass-card-hover"
            style={{
              borderRadius: '16px',
              padding: '28px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '10px',
                  background: 'rgba(6, 182, 212, 0.1)',
                  border: '1px solid rgba(6, 182, 212, 0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '20px',
                }}
              >
                <LinkedinIcon size={20} color="#22d3ee" />
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#f1f5f9', marginBottom: '6px' }}>LinkedIn</h3>
              <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '20px' }}>
                Connect on LinkedIn
              </p>
            </div>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ padding: '8px 16px', fontSize: '12px', justifyContent: 'center' }}
              aria-label="Visit LinkedIn Profile"
            >
              <LinkedinIcon size={14} /> Visit LinkedIn
            </a>
          </div>

          {/* GitHub card */}
          <div
            className="glass-card glass-card-hover"
            style={{
              borderRadius: '16px',
              padding: '28px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '10px',
                  background: 'rgba(217, 70, 239, 0.1)',
                  border: '1px solid rgba(217, 70, 239, 0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '20px',
                }}
              >
                <GithubIcon size={20} color="#e879f9" />
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#f1f5f9', marginBottom: '6px' }}>GitHub</h3>
              <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '20px' }}>
                View GitHub Repositories
              </p>
            </div>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ padding: '8px 16px', fontSize: '12px', justifyContent: 'center' }}
              aria-label="Visit GitHub Profile"
            >
              <GithubIcon size={14} /> Visit GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
