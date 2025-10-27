import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { motion } from 'framer-motion';
import blueleave from '../../assets/bluej_leaves.webp';
import {
  homeContainer,
  overlayStyle,
  contentWrapper,
  headingStyle,
  subheadingStyle,
  descriptionStyle,
  ctaButtonStyle,
  logoStyle,
} from './homeStyles';

const Home = () => {
  return (
    <Box sx={homeContainer(blueleave)}>
      <Box sx={overlayStyle} />

      <Box sx={contentWrapper}>
        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Typography sx={headingStyle}>
            Welcome to BlueJLeaves!
          </Typography>
        </motion.div>

        {/* Subheadline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <Typography sx={subheadingStyle}>
            Compliance is messy. We make it make sense.
          </Typography>
        </motion.div>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <Typography sx={descriptionStyle}>
            Let’s get you set up to see which leave laws apply to your team.
          </Typography>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          <Button variant="contained" size="large" sx={ctaButtonStyle}>
            Let’s Get Started
          </Button>
        </motion.div>

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <Box
            component="img"
            src="https://res.cloudinary.com/glide/image/fetch/f_auto,w_525,c_limit/https%3A%2F%2Fstorage.googleapis.com%2Fglide-prod.appspot.com%2Fuploads-v2%2F4HId3mD42ekY0daLiiBR%2Fpub%2FW2qzIWr0a2wfZFjZbMVq.png"
            alt="Main Logo"
            sx={logoStyle}
          />
        </motion.div>
      </Box>
    </Box>
  );
};

export default Home;
