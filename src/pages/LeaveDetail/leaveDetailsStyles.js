import { COLORS, TYPOGRAPHY, SPACING, SHADOWS, RADIUS } from '../../theme/constants';

export const leaveContainer = {
  minHeight: '100vh',
  background: 'radial-gradient(circle at top left, #eef2ff 20%, #f9fafb 80%)',
  py: SPACING.xl,
  px: SPACING.sm,
};

export const headerBox = {
  textAlign: 'center',
  maxWidth: 520,
  mx: 'auto',
  p: SPACING.lg,
  borderRadius: RADIUS.lg,
  background: 'rgba(255, 255, 255, 0.85)',
  backdropFilter: 'blur(10px)',
  border: `1px solid ${COLORS.border}`,
  boxShadow: SHADOWS.medium,
  mb: SPACING.xl,
};

export const logoStyle = {
  width: 90,
  height: 90,
  borderRadius: '50%',
  mb: SPACING.sm,
  boxShadow: SHADOWS.light,
};

export const headerTitle = {
  fontWeight: TYPOGRAPHY.weights.bold,
  color: '#1E3A8A',
  fontFamily: TYPOGRAPHY.fontFamily,
};

export const headerSubtitle = {
  mt: SPACING.xs,
  color: '#475569',
  fontFamily: TYPOGRAPHY.fontFamily,
  '& span': {
    fontWeight: TYPOGRAPHY.weights.bold,
    color: '#111827',
  },
};

export const cardWrapper = {
  borderRadius: '20px',
  p: SPACING.lg,
  maxWidth: 520,
  mx: 'auto',
  background: 'rgba(255, 255, 255, 0.9)',
  backdropFilter: 'blur(12px)',
  border: `1px solid ${COLORS.borderHover}`,
  boxShadow: SHADOWS.light,
};

export const cardTitle = {
  fontSize: '20px',
  fontWeight: TYPOGRAPHY.weights.semibold,
  mb: SPACING.md,
  textAlign: 'center',
  color: '#1E3A8A',
  fontFamily: TYPOGRAPHY.fontFamily,
};

export const navSection = {
  mt: SPACING.xl,
  textAlign: 'center',
  maxWidth: 700,
  mx: 'auto',
  pb: SPACING.lg,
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
