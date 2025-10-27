import { COLORS, TYPOGRAPHY, SPACING, SHADOWS, RADIUS } from '../../theme/constants';

export const pageContainer = {
  minHeight: '100vh',
  background: 'radial-gradient(circle at top left, #eef2ff 20%, #f9fafb 80%)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  px: SPACING.sm,
};

export const cardBox = {
  maxWidth: 480,
  p: SPACING.lg,
  borderRadius: RADIUS.md,
  background: 'rgba(255, 255, 255, 0.9)',
  backdropFilter: 'blur(12px)',
  border: `1px solid ${COLORS.borderHover}`,
  boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
  textAlign: 'center',
};

export const messageText = {
  fontSize: '1.1rem',
  fontWeight: TYPOGRAPHY.weights.semibold,
  mb: SPACING.md,
  color: '#111827',
  lineHeight: 1.6,
};

export const buttonGroup = {
  display: 'flex',
  justifyContent: 'center',
  gap: SPACING.md,
  mt: SPACING.sm,
};

export const noButton = {
  borderRadius: RADIUS.pill,
  px: 4,
  py: 1.2,
  fontWeight: TYPOGRAPHY.weights.semibold,
  textTransform: 'none',
  borderColor: '#d1d5db',
  color: '#374151',
  background: COLORS.white,
  '&:hover': {
    backgroundColor: '#f3f4f6',
  },
};

export const yesButton = {
  borderRadius: RADIUS.pill,
  px: 4,
  py: 1.2,
  fontWeight: TYPOGRAPHY.weights.semibold,
  textTransform: 'none',
  background: COLORS.gradient,
  boxShadow: '0 3px 10px rgba(0,0,0,0.2)',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-2px)',
    background: COLORS.gradientHover,
  },
};
