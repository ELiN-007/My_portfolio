import React from 'react';
import { TechLogoImg } from '../common/TechLogos';

interface HeroAvatarProps {
  isDark: boolean;
  name: string;
}

const HeroAvatar: React.FC<HeroAvatarProps> = ({ isDark, name }) => {
  const accent = 'linear-gradient(135deg, #6366f1 0%, #06b6d4 100%)';

  const skillChips = [
    { label: 'JavaScript', file: 'javascript.svg', invertInDark: false },
    { label: 'Node.js', file: 'nodejs.svg', invertInDark: false },
    { label: 'React.js', file: 'react.svg', invertInDark: false },
  ];

  const rightColStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    animation: 'fadeIn 0.8s 0.3s ease both',
  };

  const avatarRingStyle: React.CSSProperties = {
    width: 'clamp(240px, 35vw, 360px)',
    height: 'clamp(240px, 35vw, 360px)',
    borderRadius: '50%',
    background: accent,
    padding: '4px',
    position: 'relative',
    animation: 'float 4s ease-in-out infinite',
    flexShrink: 0,
  };

  const avatarInnerStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    borderRadius: '50%',
    background: isDark
      ? 'linear-gradient(145deg, #1e1e3a 0%, #0f1729 100%)'
      : 'linear-gradient(145deg, #e8eaf6 0%, #c5cae9 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  };

  const avatarImageStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center 10%',
  };

  const openBadgeStyle: React.CSSProperties = {
    position: 'absolute',
    top: '10%',
    right: '-5%',
    background: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
    color: '#fff',
    padding: '0.45rem 0.9rem',
    borderRadius: '20px',
    fontSize: '0.78rem',
    fontWeight: 700,
    whiteSpace: 'nowrap',
    boxShadow: '0 4px 14px rgba(16,185,129,0.4)',
    animation: 'floatBadge 3s ease-in-out infinite',
    display: 'flex',
    alignItems: 'center',
    gap: '0.3rem',
  };

  const chipsWrapStyle: React.CSSProperties = {
    position: 'absolute',
    bottom: '5%',
    left: '-8%',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  };

  const chipStyle: React.CSSProperties = {
    background: 'var(--bg-card)',
    border: '1px solid var(--border-color)',
    color: 'var(--text-primary)',
    padding: '0.35rem 0.8rem',
    borderRadius: '20px',
    fontSize: '0.78rem',
    fontWeight: 600,
    whiteSpace: 'nowrap',
    boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
    animation: 'floatBadge 3.5s ease-in-out infinite',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
  };

  return (
    <div style={rightColStyle}>
      <div style={avatarRingStyle}>
        <div style={avatarInnerStyle}>
          <img
            src={`${import.meta.env.BASE_URL}ya-fa-elin.png`}
            alt={`${name} profile`}
            style={avatarImageStyle}
          />
        </div>

        <div style={openBadgeStyle}>
          <span
            style={{
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              background: '#fff',
              display: 'inline-block',
              animation: 'pulseGreen 1.4s ease-in-out infinite',
            }}
          />
          Seeking Internship
        </div>

        <div style={chipsWrapStyle}>
          {skillChips.map((chip, i) => (
            <div
              key={chip.label}
              style={{
                ...chipStyle,
                animationDelay: `${i * 0.4}s`,
              }}
            >
              <TechLogoImg
                name={chip.label}
                file={chip.file}
                size={16}
                isDark={isDark}
                invertInDark={chip.invertInDark}
              />
              <span>{chip.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HeroAvatar;
