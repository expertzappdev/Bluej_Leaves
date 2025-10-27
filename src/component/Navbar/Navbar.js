import React, { useState } from 'react';
import {
  Button,
  IconButton,
  Avatar,
  useMediaQuery,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { useTheme } from '@mui/material/styles';
import { Link, useLocation } from 'react-router-dom';
import {
  navbarContainer,
  logoImage,
  centerLinks,
  navButton,
  avatarStyle,
  drawerContainer,
  drawerLogo,
  drawerListItemText,
} from './navbarStyles';

const Navbar = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const location = useLocation();

  const [open, setOpen] = useState(false);

  const toggleDrawer = (state) => () => setOpen(state);
  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Dashboard', path: '/dashboard' },
  ];

  return (
    <Box sx={navbarContainer(isMobile)}>
      {/* Left Section */}
      <Box sx={{ alignItems: 'center', flexShrink: 0 }}>
        {isMobile ? (
          <IconButton
            edge="start"
            aria-label="menu"
            sx={{ color: '#374151' }}
            onClick={toggleDrawer(true)}
          >
            <MenuIcon />
          </IconButton>
        ) : (
          <img
            src="https://res.cloudinary.com/glide/image/fetch/f_auto,h_150,c_limit/https%3A%2F%2Ffirebasestorage.googleapis.com%2Fv0%2Fb%2Fglide-prod.appspot.com%2Fo%2Ficon-images%252Fanonymous-b3ea5fb1-589d-4a66-8b37-145f22b1b0a0.png%3Falt%3Dmedia%26token%3D96882b7c-1bc9-41f5-b436-85aa9c271da4"
            alt="Logo"
            style={logoImage}
          />
        )}
      </Box>

      {/* Center Section (Desktop Only) */}
      {!isMobile && (
        <Box sx={centerLinks}>
          {navLinks.map((link) => (
            <Button
              key={link.path}
              component={Link}
              to={link.path}
              disableElevation
              sx={navButton(isActive(link.path))}
            >
              {link.label}
            </Button>
          ))}
        </Box>
      )}

      {/* Right Section (Avatar) */}
      {!isMobile && (
        <Box sx={{ flexShrink: 0 }}>
          <Avatar sx={avatarStyle}>S</Avatar>
        </Box>
      )}

      {/* Mobile Drawer */}
      <Drawer anchor="left" open={open} onClose={toggleDrawer(false)}>
        <Box sx={drawerContainer} role="presentation" onClick={toggleDrawer(false)}>
          <img
            src="https://res.cloudinary.com/glide/image/fetch/f_auto,h_150,c_limit/https%3A%2F%2Ffirebasestorage.googleapis.com%2Fv0%2Fb%2Fglide-prod.appspot.com%2Fo%2Ficon-images%252Fanonymous-b3ea5fb1-589d-4a66-8b37-145f22b1b0a0.png%3Falt%3Dmedia%26token%3D96882b7c-1bc9-41f5-b436-85aa9c271da4"
            alt="Logo"
            style={drawerLogo}
          />

          <List>
            {navLinks.map((link) => (
              <ListItem key={link.path} disablePadding>
                <ListItemButton
                  component={Link}
                  to={link.path}
                  selected={isActive(link.path)}
                >
                  <ListItemText
                    primary={link.label}
                    primaryTypographyProps={drawerListItemText(isActive(link.path))}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </Box>
  );
};

export default Navbar;
