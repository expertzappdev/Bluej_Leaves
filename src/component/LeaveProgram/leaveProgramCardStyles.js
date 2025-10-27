import { COLORS, TYPOGRAPHY, SPACING, SHADOWS, RADIUS } from '../../theme/constants';

export const cardContainer = {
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

export const cardHeader = {
  display: 'flex',
  alignItems: 'center',
  mb: SPACING.xs,
};

export const titleText = {
  fontWeight: TYPOGRAPHY.weights.bold,
  fontSize: '18px',
  flex: 1,
  color: '#111827',
};

export const typePill = {
  background: 'linear-gradient(to right, #facc15, #f59e0b)',
  padding: '4px 10px',
  borderRadius: RADIUS.pill,
  fontWeight: TYPOGRAPHY.weights.semibold,
  fontSize: '12px',
  color: '#1f2937',
  boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
};

export const durationText = {
  fontSize: '14px',
  fontWeight: TYPOGRAPHY.weights.semibold,
  color: '#1E3A8A',
  mb: SPACING.xs,
};

export const descriptionText = {
  fontSize: '14px',
  color: '#4b5563',
  lineHeight: 1.6,
};
