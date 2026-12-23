import React from 'react';

export interface TechLogoEntry {
  name: string;
  file: string;
  invertInDark: boolean;
}

export const CORE_TECH_LOGOS: TechLogoEntry[] = [
  { name: 'HTML', file: 'html5.svg', invertInDark: false },
  { name: 'CSS', file: 'css3.svg', invertInDark: false },
  { name: 'JavaScript', file: 'javascript.svg', invertInDark: false },
  { name: 'Node.js', file: 'nodejs.svg', invertInDark: false },
  { name: 'Express.js', file: 'express.svg', invertInDark: true },
  { name: 'React.js', file: 'react.svg', invertInDark: false },
];

export const ALL_SKILL_LOGOS: TechLogoEntry[] = [
  ...CORE_TECH_LOGOS,
  { name: 'Python', file: 'python.svg', invertInDark: false },
  { name: 'MySQL', file: 'mysql.svg', invertInDark: false },
  { name: 'Linux', file: 'ubuntu.svg', invertInDark: false },
  { name: 'Microsoft Azure', file: 'azure.svg', invertInDark: false },
  { name: 'Microsoft Excel', file: 'excel.svg', invertInDark: false },
  { name: 'Microsoft Word', file: 'word.svg', invertInDark: false },
  { name: 'Microsoft PowerPoint', file: 'powerpoint.svg', invertInDark: false },
  { name: 'Postman', file: 'postman.svg', invertInDark: false },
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
