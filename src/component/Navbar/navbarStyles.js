import { COLORS, TYPOGRAPHY, SPACING, SHADOWS, RADIUS } from '../../theme/constants';

export const navbarContainer = (isMobile) => ({
  position: 'sticky',
  top: 0,
  zIndex: 1000,
  background: 'rgba(255, 255, 255, 0.85)',
  backdropFilter: 'blur(12px)',
  borderBottom: '3px solid transparent',
  borderImage: 'linear-gradient(to right, #2563eb, #06b6d4, #16a34a) 1',
  px: isMobile ? SPACING.sm : SPACING.lg,
  py: 1.5,
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  boxShadow: SHADOWS.medium,
});

export const logoImage = {
  height: 20,
  width: 95,
};

export const centerLinks = {
  display: 'flex',
  gap: SPACING.md,
  flex: 1,
  justifyContent: 'center',
};

export const navButton = (active) => ({
  textTransform: 'none',
  fontWeight: active ? 700 : 500,
  fontSize: '0.9rem',
  px: SPACING.md,
  borderRadius: RADIUS.md,
  color: active ? '#111827' : '#374151',
  background: active ? 'linear-gradient(to right, #e0f2fe, #f0fdf4)' : 'transparent',
  boxShadow: active ? '0 2px 6px rgba(0,0,0,0.1)' : 'none',
  transition: 'all 0.25s ease',
  '&:hover': {
    background: active
      ? 'linear-gradient(to right, #bae6fd, #bbf7d0)'
      : '#f3f4f6',
    transform: 'translateY(-2px)',
  },
});

export const avatarStyle = {
  bgcolor: 'linear-gradient(to right, #38bdf8, #22c55e)',
  color: '#fff',
  width: 34,
  height: 34,
  fontSize: 14,
  fontWeight: 600,
  boxShadow: SHADOWS.light,
  transition: 'all 0.25s ease',
  cursor: 'pointer',
  '&:hover': {
    transform: 'scale(1.05)',
    boxShadow: '0 6px 14px rgba(0,0,0,0.2)',
  },
};

export const drawerContainer = {
  width: 220,
  p: SPACING.md,
  background: 'linear-gradient(to bottom, #f0f9ff, #f0fdf4)',
  height: '100%',
};

export const drawerLogo = {
  height: 25,
  mb: SPACING.md,
};

export const drawerListItemText = (active) => ({
  fontWeight: active ? 700 : 500,
  color: active ? '#111827' : '#374151',
});
