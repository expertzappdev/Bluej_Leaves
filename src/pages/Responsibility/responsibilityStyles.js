import { COLORS, TYPOGRAPHY, SPACING, SHADOWS, RADIUS } from '../../theme/constants';

export const container = {
  minHeight: '100vh',
  background: 'radial-gradient(circle at top left, #eef2ff 20%, #f9fafb 80%)',
  py: SPACING.xl,
  px: SPACING.sm,
};

export const heroCard = {
  maxWidth: 520,
  mx: 'auto',
  p: SPACING.lg,
  borderRadius: RADIUS.lg,
  background: 'rgba(255, 255, 255, 0.85)',
  backdropFilter: 'blur(12px)',
  border: `1px solid ${COLORS.border}`,
  boxShadow: '0 12px 32px rgba(0,0,0,0.15)',
  textAlign: 'center',
  mb: SPACING.xl,
};

export const logoStyle = {
  width: 90,
  height: 90,
  borderRadius: '50%',
  mb: SPACING.sm,
  boxShadow: SHADOWS.light,
};

export const heroTitle = {
  fontWeight: TYPOGRAPHY.weights.bold,
  color: '#1E3A8A',
  mb: SPACING.xs,
  fontFamily: TYPOGRAPHY.fontFamily,
};

export const heroSubtitle = {
  color: '#475569',
  fontSize: TYPOGRAPHY.fontSizes.md,
  fontFamily: TYPOGRAPHY.fontFamily,
  '& span': {
    fontWeight: TYPOGRAPHY.weights.bold,
    color: '#111827',
  },
};

// Main animated card
export const cardWrapper = {
  borderRadius: RADIUS.md,
  p: SPACING.lg,
  maxWidth: 500,
  mx: 'auto',
  background: 'rgba(255, 255, 255, 0.9)',
  backdropFilter: 'blur(10px)',
  border: `1px solid ${COLORS.borderHover}`,
  boxShadow: '0 10px 28px rgba(0,0,0,0.15)',
};

// Navigation section
export const navSection = {
  mt: SPACING.xl,
  maxWidth: 580,
  mx: 'auto',
  pb: SPACING.lg,
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
};

// Buttons
export const prevButton = {
  textTransform: 'none',
  fontSize: '15px',
  fontWeight: TYPOGRAPHY.weights.semibold,
  borderRadius: RADIUS.pill,
  px: 4,
  py: 1.5,
  background: 'linear-gradient(to right, #6b7280, #4b5563, #111827)',
  boxShadow: '0 3px 10px rgba(0,0,0,0.2)',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-2px)',
    background: 'linear-gradient(to right, #4b5563, #374151, #0f172a)',
  },
};

export const nextButton = {
  textTransform: 'none',
  fontSize: '15px',
  fontWeight: TYPOGRAPHY.weights.semibold,
  borderRadius: RADIUS.pill,
  px: 4,
  py: 1.5,
  background: COLORS.gradient,
  boxShadow: '0 3px 10px rgba(0,0,0,0.2)',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-2px)',
    background: COLORS.gradientHover,
  },
};

// Disclaimer box
export const disclaimerBox = {
  mt: SPACING.lg,
  px: SPACING.md,
  py: SPACING.sm,
  backgroundColor: 'rgba(249,250,251,0.9)',
  borderRadius: RADIUS.md,
  maxWidth: 520,
  mx: 'auto',
  boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.08)',
};

export const disclaimerText = {
  fontSize: '12px',
  lineHeight: 1.6,
  color: 'text.secondary',
};
