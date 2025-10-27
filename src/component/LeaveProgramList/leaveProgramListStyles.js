import { COLORS, TYPOGRAPHY, SPACING, SHADOWS, RADIUS } from '../../theme/constants';

export const listContainer = {};

export const programCard = {
  mb: SPACING.md,
  p: SPACING.md,
  borderRadius: RADIUS.md,
  background:
    'linear-gradient(145deg, rgba(255,255,255,0.95), rgba(240,248,255,0.9))',
  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 6px 18px rgba(0,0,0,0.15)',
  },
};

export const programTitle = {
  fontWeight: TYPOGRAPHY.weights.bold,
  mb: SPACING.xs,
  fontSize: '1.1rem',
  color: '#111827',
  display: 'flex',
  alignItems: 'center',
  gap: 1,
};

export const programIcon = {
  color: COLORS.primary,
  fontSize: '1.2rem',
};

export const divider = {
  mb: SPACING.md,
};

export const descriptionBlock = {
  mb: SPACING.sm,
};

export const headingText = {
  fontWeight: TYPOGRAPHY.weights.semibold,
  color: '#1E3A8A',
  mb: 0.5,
  fontSize: '0.95rem',
};

export const detailText = {
  color: 'text.secondary',
  fontSize: '0.9rem',
  lineHeight: 1.6,
  whiteSpace: 'pre-line',
};
