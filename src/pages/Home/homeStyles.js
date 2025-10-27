import { COLORS, TYPOGRAPHY, SPACING, SHADOWS, RADIUS } from '../../theme/constants';

export const homeContainer = (bgImage) => ({
  minHeight: '100vh',
  backgroundImage: `url(${bgImage})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  px: SPACING.sm,
  position: 'relative',
  overflow: 'hidden',
});

export const overlayStyle = {
  position: 'absolute',
  inset: 0,
  background: COLORS.overlaySoft,
  zIndex: 0,
};

export const contentWrapper = {
  position: 'relative',
  zIndex: 1,
};

export const headingStyle = {
  fontWeight: TYPOGRAPHY.weights.extrabold,
  color: COLORS.white,
  mb: SPACING.sm,
  fontFamily: TYPOGRAPHY.fontFamily,
  fontSize: { xs: '28px', sm: '36px', md: '44px' },
  lineHeight: TYPOGRAPHY.lineHeights.tight,
};

export const subheadingStyle = {
  fontWeight: TYPOGRAPHY.weights.semibold,
  color: '#e0f2fe',
  mb: SPACING.sm,
  fontFamily: TYPOGRAPHY.fontFamily,
  fontSize: { xs: '20px', sm: '24px', md: '28px' },
};

export const descriptionStyle = {
  color: COLORS.lightText,
  mb: SPACING.lg,
  maxWidth: 520,
  mx: 'auto',
  fontSize: TYPOGRAPHY.fontSizes.md,
  lineHeight: TYPOGRAPHY.lineHeights.relaxed,
};

export const ctaButtonStyle = {
  background: COLORS.gradient,
  color: COLORS.white,
  fontWeight: TYPOGRAPHY.weights.bold,
  px: 5,
  py: 1.8,
  borderRadius: RADIUS.pill,
  fontSize: '16px',
  textTransform: 'none',
  boxShadow: SHADOWS.light,
  mb: SPACING.xl,
  '&:hover': {
    background: COLORS.gradientHover,
    boxShadow: SHADOWS.medium,
  },
};

export const logoStyle = {
  width: { xs: 160, sm: 220, md: 260 },
  filter: 'drop-shadow(0 6px 16px rgba(0,0,0,0.3))',
  transition: 'all 0.3s ease',
  '&:hover': { transform: 'scale(1.05)' },
};
