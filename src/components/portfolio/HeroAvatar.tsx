import React from 'react';
import { TechLogoImg } from '../common/TechLogos';
import './HeroAvatar.css';

interface HeroAvatarProps {
  isDark: boolean;
  name: string;
}

const ORBIT_MOONS = [
  { label: 'JavaScript', file: 'javascript.svg', invertInDark: false },
  { label: 'React.js', file: 'react.svg', invertInDark: false },
  { label: 'Node.js', file: 'nodejs.svg', invertInDark: false },
  { label: 'Python', file: 'python.svg', invertInDark: false },
  { label: 'MySQL', file: 'mysql.svg', invertInDark: false },
  { label: 'Express.js', file: 'express.svg', invertInDark: true },
  { label: 'HTML', file: 'html5.svg', invertInDark: false },
  { label: 'CSS', file: 'css3.svg', invertInDark: false },
];

const HeroAvatar: React.FC<HeroAvatarProps> = ({ isDark, name }) => {
  const step = 360 / ORBIT_MOONS.length;

  return (
    <div className="hero-avatar-wrapper">
      <div className="hero-orbit-stage">
        {/* Dashed orbit track */}
        <div className="hero-orbit-track" />

        {/* Orbiting round tech moons */}
        <div className="hero-orbit-spinner">
          {ORBIT_MOONS.map((moon, index) => (
            <div
              key={moon.label}
              className="hero-orbit-moon-slot"
              style={{ ['--moon-angle' as string]: `${index * step}deg` }}
            >
              <div className="hero-orbit-moon" title={moon.label}>
                <TechLogoImg
                  name={moon.label}
                  file={moon.file}
                  size={22}
                  isDark={isDark}
                  invertInDark={moon.invertInDark}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Profile picture */}
        <div className="hero-avatar-ring">
          <div className="hero-avatar-inner">
            <img
              src={`${import.meta.env.BASE_URL}ya-fa-elin.jpg`}
              alt={`${name} profile`}
              className="hero-avatar-image"
            />
          </div>
        </div>

        {/* Status badge */}
        <div className="hero-open-badge">
          <span className="hero-open-dot" />
          Seeking Internship
        </div>
      </div>
    </div>
  );
};

export default HeroAvatar;
