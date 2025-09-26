import React from 'react';
import {
  Button,
  IconButton,
  Avatar,
  useMediaQuery,
  Box,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { useTheme } from '@mui/material/styles';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <Box
      sx={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        background: 'rgba(255, 255, 255, 0.85)',
        backdropFilter: 'blur(12px)',
        borderBottom: '3px solid transparent',
        borderImage: 'linear-gradient(to right, #2563eb, #06b6d4, #16a34a) 1',
        px: isMobile ? 2 : 6,
        py: 1.5,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
      }}
    >
      {/* Left Section */}
      <Box sx={{ alignItems: 'center', flexShrink: 0 }}>
        {isMobile ? (
          <IconButton edge="start" aria-label="menu" sx={{ color: '#374151' }}>
            <MenuIcon />
          </IconButton>
        ) : (
          <img
            src="https://res.cloudinary.com/glide/image/fetch/f_auto,h_150,c_limit/https%3A%2F%2Ffirebasestorage.googleapis.com%2Fv0%2Fb%2Fglide-prod.appspot.com%2Fo%2Ficon-images%252Fanonymous-b3ea5fb1-589d-4a66-8b37-145f22b1b0a0.png%3Falt%3Dmedia%26token%3D96882b7c-1bc9-41f5-b436-85aa9c271da4"
            alt="Logo"
            style={{ height: 20, width:95 }} // 👈 decreased size
          />
        )}
      </Box>

      {/* Center Section */}
      {!isMobile && (
        <Box
          sx={{
            display: 'flex',
            gap: 2,
            flex: 1, // 👈 take remaining space
            justifyContent: 'center', // 👈 true center
          }}
        >
          <Button
            component={Link}
            to="/"
            disableElevation
            sx={{
              textTransform: 'none',
              fontWeight: isActive('/') ? 700 : 500,
              fontSize: '0.9rem',
              px: 2,
              borderRadius: '12px',
              color: isActive('/') ? '#111827' : '#374151',
              background: isActive('/')
                ? 'linear-gradient(to right, #e0f2fe, #f0fdf4)'
                : 'transparent',
              boxShadow: isActive('/') ? '0 2px 6px rgba(0,0,0,0.1)' : 'none',
              transition: 'all 0.25s ease',
              '&:hover': {
                background: isActive('/')
                  ? 'linear-gradient(to right, #bae6fd, #bbf7d0)'
                  : '#f3f4f6',
                transform: 'translateY(-2px)',
              },
            }}
          >
            Home
          </Button>

          <Button
            component={Link}
            to="/dashboard"
            disableElevation
            sx={{
              textTransform: 'none',
              fontWeight: isActive('/dashboard') ? 700 : 500,
              fontSize: '0.9rem',
              px: 2,
              borderRadius: '12px',
              color: isActive('/dashboard') ? '#111827' : '#374151',
              background: isActive('/dashboard')
                ? 'linear-gradient(to right, #e0f2fe, #f0fdf4)'
                : 'transparent',
              boxShadow: isActive('/dashboard') ? '0 2px 6px rgba(0,0,0,0.1)' : 'none',
              transition: 'all 0.25s ease',
              '&:hover': {
                background: isActive('/dashboard')
                  ? 'linear-gradient(to right, #bae6fd, #bbf7d0)'
                  : '#f3f4f6',
                transform: 'translateY(-2px)',
              },
            }}
          >
            Dashboard
          </Button>
        </Box>
      )}

      {/* Right Section */}
      {!isMobile && (
        <Box sx={{ flexShrink: 0 }}>
          <Avatar
            sx={{
              bgcolor: 'linear-gradient(to right, #38bdf8, #22c55e)',
              color: '#fff',
              width: 34,
              height: 34,
              fontSize: 14,
              fontWeight: 600,
              boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
              transition: 'all 0.25s ease',
              cursor: 'pointer',
              '&:hover': {
                transform: 'scale(1.05)',
                boxShadow: '0 6px 14px rgba(0,0,0,0.2)',
              },
            }}
          >
            S
          </Avatar>
        </Box>
      )}
    </Box>
  );
};

export default Navbar;
