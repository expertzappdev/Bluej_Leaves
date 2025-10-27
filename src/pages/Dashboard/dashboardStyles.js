import { COLORS, TYPOGRAPHY, SPACING, SHADOWS, RADIUS } from '../../theme/constants';

export const dashboardContainer = (bgImage) => ({
  minHeight: '100vh',
  backgroundImage: `url(${bgImage})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  px: SPACING.sm,
  position: 'relative',
  overflow: 'hidden',
});

export const overlayGradient = {
  position: 'absolute',
  inset: 0,
  background: COLORS.overlay,
  zIndex: 0,
};

export const contentWrapper = {
  width: '100%',
  maxWidth: 600,
  zIndex: 1,
};

export const cardWrapper = {
  p: SPACING.lg,
  borderRadius: RADIUS.lg,
  background: 'rgba(255, 255, 255, 0.1)',
  backdropFilter: 'blur(14px)',
  border: `1px solid ${COLORS.border}`,
  boxShadow: SHADOWS.medium,
  textAlign: 'center',
};

export const logoStyle = {
  width: 90,
  height: 90,
  borderRadius: '50%',
  mb: SPACING.sm,
  boxShadow: SHADOWS.light,
};

export const titleStyle = {
  fontWeight: TYPOGRAPHY.weights.bold,
  fontFamily: TYPOGRAPHY.fontFamily,
  fontSize: { xs: '22px', sm: '28px' },
  color: COLORS.white,
  mb: SPACING.xs,
};

export const subtitleStyle = {
  color: COLORS.mutedText,
  mb: SPACING.lg,
  fontSize: TYPOGRAPHY.fontSizes.sm,
  fontFamily: TYPOGRAPHY.fontFamily,
  maxWidth: 460,
  mx: 'auto',
};

export const labelStyle = {
  mb: SPACING.xs,
  fontFamily: TYPOGRAPHY.fontFamily,
  color: COLORS.white,
};

export const formControlStyle = {
  mb: SPACING.md,
  '& .MuiInputLabel-root': {
    color: COLORS.white,
  },
};

export const selectStyle = {
  backgroundColor: 'rgba(255, 255, 255, 0.15)',
  color: COLORS.white,
  borderRadius: RADIUS.md,
  '& .MuiSvgIcon-root': {
    color: COLORS.white,
  },
  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: COLORS.borderHover,
  },
  '&:hover .MuiOutlinedInput-notchedOutline': {
    borderColor: COLORS.white,
  },
};

export const textFieldStyle = {
  backgroundColor: 'rgba(255, 255, 255, 0.15)',
  borderRadius: RADIUS.md,
  mb: SPACING.lg,
  input: { color: COLORS.white },
  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: COLORS.borderHover,
  },
  '&:hover .MuiOutlinedInput-notchedOutline': {
    borderColor: COLORS.white,
  },
};

export const buttonStyle = {
  background: COLORS.gradient,
  color: COLORS.white,
  fontWeight: TYPOGRAPHY.weights.semibold,
  borderRadius: RADIUS.pill,
  textTransform: 'none',
  px: 5,
  py: 1.5,
  fontSize: '15px',
  fontFamily: TYPOGRAPHY.fontFamily,
  boxShadow: SHADOWS.light,
  transition: 'all 0.3s ease',
  '&:hover': {
    background: COLORS.gradientHover,
    transform: 'translateY(-2px)',
  },
};
