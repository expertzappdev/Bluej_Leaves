// Centralized design constants for the whole app

const COLORS = {
  primary: '#2563eb',
  secondary: '#4f46e5',
  accent: '#16a34a',
  gradient:
    'linear-gradient(to right, #2563eb, #4f46e5, #16a34a)',
  gradientHover:
    'linear-gradient(to right, #1d4ed8, #4338ca, #15803d)',
  white: '#ffffff',
  lightText: '#f3f4f6',
  mutedText: '#e5e7eb',
  overlay:
    'linear-gradient(to bottom right, rgba(30, 58, 138, 0.8), rgba(6, 95, 70, 0.8))',
  overlaySoft:
    'linear-gradient(to bottom right, rgba(30, 58, 138, 0.7), rgba(6, 95, 70, 0.7))',
  border: 'rgba(255,255,255,0.2)',
  borderHover: 'rgba(255,255,255,0.4)',
};

const TYPOGRAPHY = {
  fontFamily: '"Montserrat", sans-serif',
  weights: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
  },
  lineHeights: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.6,
  },
  fontSizes: {
    xs: '0.8rem',
    sm: '0.95rem',
    md: '1rem',
    lg: '1.25rem',
    xl: '1.75rem',
    xxl: '2.25rem',
  },
};

const SPACING = {
  xs: 1,
  sm: 2,
  md: 3,
  lg: 4,
  xl: 6,
};

const SHADOWS = {
  light: '0 6px 16px rgba(0,0,0,0.2)',
  medium: '0 8px 20px rgba(0,0,0,0.25)',
};

const RADIUS = {
  sm: '8px',
  md: '16px',
  lg: '24px',
  pill: '999px',
};

export { COLORS, TYPOGRAPHY, SPACING, SHADOWS, RADIUS };
