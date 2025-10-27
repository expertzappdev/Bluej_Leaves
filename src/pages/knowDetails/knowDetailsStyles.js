import { COLORS, TYPOGRAPHY, SPACING, SHADOWS, RADIUS } from '../../theme/constants';

export const knowContainer = {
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

// Card wrapper (main list container)
export const cardWrapper = {
  borderRadius: RADIUS.md,
  p: SPACING.lg,
  maxWidth: 520,
  mx: 'auto',
  background: 'rgba(255, 255, 255, 0.9)',
  backdropFilter: 'blur(12px)',
  border: `1px solid ${COLORS.borderHover}`,
  boxShadow: SHADOWS.light,
};

// Individual info cards
export const infoCard = {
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

export const infoTitle = {
  fontWeight: TYPOGRAPHY.weights.bold,
  mb: SPACING.xs,
  fontSize: '1.1rem',
  color: '#111827',
  display: 'flex',
  alignItems: 'center',
  gap: 1,
};

export const infoHeading = {
  fontWeight: TYPOGRAPHY.weights.semibold,
  color: '#1E3A8A',
};

export const infoDetail = {
  color: 'text.secondary',
  fontSize: '0.9rem',
  lineHeight: 1.5,
};

export const infoNoteHeading = {
  fontWeight: TYPOGRAPHY.weights.semibold,
  color: '#374151',
};

export const infoNoteDetail = {
  color: 'text.secondary',
  display: 'inline',
  fontSize: '0.85rem',
};

// “Want help coordinating” text
export const helpText = {
  color: COLORS.primary,
  fontWeight: TYPOGRAPHY.weights.semibold,
  cursor: 'pointer',
  mt: SPACING.lg,
  textAlign: 'center',
  '&:hover': { textDecoration: 'underline' },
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

// Dialog styles
export const dialogContent = {
  textAlign: 'center',
  p: SPACING.lg,
  background: 'linear-gradient(to bottom, #f9fafb, #eef2ff)',
};

export const dialogLogo = {
  width: 80,
  height: 80,
  borderRadius: '50%',
  mb: SPACING.sm,
  boxShadow: SHADOWS.light,
};

export const dialogTitle = {
  fontWeight: TYPOGRAPHY.weights.bold,
  mb: SPACING.md,
};

export const emailField = {
  mb: SPACING.md,
  backgroundColor: 'rgba(255,255,255,0.8)',
  borderRadius: RADIUS.md,
  '& input': { textAlign: 'center' },
};

export const dialogSubmit = {
  background: COLORS.gradient,
  color: COLORS.white,
  fontWeight: TYPOGRAPHY.weights.semibold,
  borderRadius: RADIUS.pill,
  textTransform: 'none',
  px: 5,
  py: 1.5,
  '&:hover': { background: COLORS.gradientHover },
};
