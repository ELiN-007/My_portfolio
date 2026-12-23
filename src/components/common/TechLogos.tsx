import React from 'react';

export const CORE_TECH_LOGOS = [
  { name: 'HTML', file: 'html5.svg', invertInDark: false },
  { name: 'CSS', file: 'css3.svg', invertInDark: false },
  { name: 'JavaScript', file: 'javascript.svg', invertInDark: false },
  { name: 'Node.js', file: 'nodejs.svg', invertInDark: false },
  { name: 'Express.js', file: 'express.svg', invertInDark: true },
  { name: 'React.js', file: 'react.svg', invertInDark: false },
];

interface TechLogoProps {
  name: string;
  file: string;
  size?: number;
  isDark?: boolean;
  invertInDark?: boolean;
}

export const TechLogoImg: React.FC<TechLogoProps> = ({
  name,
  file,
  size = 18,
  isDark = true,
  invertInDark = false,
}) => (
  <img
    src={`${import.meta.env.BASE_URL}logos/${file}`}
    alt={name}
    title={name}
    width={size}
    height={size}
    style={{
      width: size,
      height: size,
      objectFit: 'contain',
      display: 'block',
      filter: invertInDark && isDark ? 'invert(1)' : 'none',
    }}
  />
);
