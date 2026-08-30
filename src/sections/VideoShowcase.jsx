import { useRef, useState } from 'react';
import { Play, Film, AlertCircle } from 'lucide-react';
import { videoShowcase } from '../data/portfolioData';

export default function VideoShowcase() {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handlePlay = () => {
    if (hasError) return;
    if (videoRef.current) {
      if (playing) {
        videoRef.current.pause();
        setPlaying(false);
      } else {
        videoRef.current.play().catch(() => {
          setHasError(true);
          setPlaying(false);
        });
        setPlaying(true);
      }
    }
  };

  return (
    <section
      id="video-showcase"
      aria-label="Video showcase reel"
      style={{
        padding: '120px 24px',
        background: 'linear-gradient(180deg, #0a0e1a 0%, #080b12 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background glow */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '600px',
          height: '300px',
          background: 'radial-gradient(ellipse, rgba(124,58,237,0.07) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: '1100px', margin: '0 auto', position: 'relative' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <span className="section-badge" style={{ marginBottom: '20px', display: 'inline-flex' }}>
            <Film size={12} />
            Video Showcase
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
            {videoShowcase.title}
          </h2>
          <p style={{ fontSize: '16px', color: '#64748b', maxWidth: '500px', margin: '0 auto', lineHeight: 1.7 }}>
            {videoShowcase.description}
          </p>
        </div>

        {/* Video container */}
        <div
          style={{
            position: 'relative',
            borderRadius: '20px',
            overflow: 'hidden',
            border: '1px solid rgba(255,255,255,0.06)',
            background: '#0d1120',
            boxShadow: '0 40px 100px rgba(0,0,0,0.5)',
          }}
        >
          {/* The actual video element — replace /assets/videos/showcase.mp4 with your video */}
          {!hasError ? (
            <video
              ref={videoRef}
              poster={videoShowcase.posterSrc}
              style={{
                width: '100%',
                display: 'block',
                maxHeight: '560px',
                objectFit: 'cover',
              }}
              preload="none"
              playsInline
              onEnded={() => setPlaying(false)}
              onError={() => setHasError(true)}
              aria-label={`AI generated video: ${videoShowcase.title}`}
            >
              {/* REPLACE: Place your video at public/assets/videos/showcase.mp4 */}
              <source src={videoShowcase.videoSrc} type="video/mp4" />
            </video>
          ) : null}

          {/* Placeholder shown when video not available */}
          {(hasError || !playing) && (
            <div
              style={{
                position: hasError ? 'relative' : 'absolute',
                inset: hasError ? 'auto' : 0,
                minHeight: hasError ? '460px' : 'auto',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                background: hasError
                  ? 'linear-gradient(135deg, #0d1120 0%, #111827 100%)'
                  : 'transparent',
              }}
            >
              {!hasError && (
                <img
                  src={videoShowcase.posterSrc}
                  alt="Video poster frame — AI generated video showcase thumbnail"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                  onError={() => {}}
                />
              )}

              {/* Overlay */}
              <div
                aria-hidden="true"
                style={{
                  position: hasError ? 'static' : 'absolute',
                  inset: 0,
                  background: hasError ? 'transparent' : 'rgba(8,11,18,0.55)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '20px',
                }}
              >
                {hasError && (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                    <AlertCircle size={32} color="#334155" />
                    <span style={{ fontSize: '13px', color: '#334155', textAlign: 'center' }}>
                      Video not available yet
                    </span>
                    {/* Hint for developer — not shown to visitors as styled content */}
                    {/* DEVELOPER: Replace /assets/videos/showcase.mp4 with your AI-generated video */}
                    <span style={{ fontSize: '11px', color: '#1e293b', textAlign: 'center', fontFamily: 'monospace' }}>
                      Add video → /public/assets/videos/showcase.mp4
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Play button overlay */}
          <button
            onClick={handlePlay}
            aria-label={playing ? 'Pause video' : 'Play showcase video'}
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '72px',
              height: '72px',
              borderRadius: '50%',
              background: playing ? 'rgba(124,58,237,0.9)' : 'rgba(124,58,237,0.85)',
              border: '2px solid rgba(255,255,255,0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: hasError ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 8px 40px rgba(124,58,237,0.4)',
              opacity: playing ? 0 : 1,
            }}
          >
            <Play size={28} color="white" style={{ marginLeft: '4px' }} />
          </button>
        </div>

        {/* Info row below video */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '20px',
            marginTop: '28px',
            padding: '20px 28px',
            borderRadius: '12px',
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(255,255,255,0.04)',
          }}
        >
          <div>
            <div style={{ fontSize: '16px', fontWeight: 700, color: '#f1f5f9', fontFamily: "'Outfit', sans-serif", marginBottom: '4px' }}>
              {videoShowcase.title}
            </div>
            <div style={{ fontSize: '13px', color: '#475569' }}>Personal AI Video Experiment</div>
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {videoShowcase.tools.map((tool) => (
              <span key={tool} className="skill-tag">
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
