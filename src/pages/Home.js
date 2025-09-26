import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { motion } from 'framer-motion';
import blueleave from '../assets/bluej_leaves.webp';

const Home = () => {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundImage: `url(${blueleave})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        px: 2,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Overlay gradient for readability */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(to bottom right, rgba(30, 58, 138, 0.7), rgba(6, 95, 70, 0.7))',
          zIndex: 0,
        }}
      />

      {/* Content */}
      <Box sx={{ position: 'relative', zIndex: 1 }}>
        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Typography
            fontWeight="800"
            color="#fff"
            sx={{
              mb: 2,
              fontFamily: '"Montserrat", sans-serif !important',
              fontSize: { xs: '28px', sm: '36px', md: '44px' },
              lineHeight: 1.2,
            }}
          >
            Welcome to BlueJLeaves!
          </Typography>
        </motion.div>

        {/* Subheadline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <Typography
            fontWeight="600"
            color="#e0f2fe"
            sx={{
              mb: 2,
              fontFamily: '"Montserrat", sans-serif !important',
              fontSize: { xs: '20px', sm: '24px', md: '28px' },
            }}
          >
            Compliance is messy. We make it make sense.
          </Typography>
        </motion.div>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <Typography
            variant="body1"
            color="#f3f4f6"
            sx={{
              mb: 4,
              maxWidth: '520px',
              mx: 'auto',
              fontSize: '1rem',
              lineHeight: 1.6,
            }}
          >
            Let’s get you set up to see which leave laws apply to your team.
          </Typography>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          <Button
            variant="contained"
            size="large"
            sx={{
              background:
                'linear-gradient(to right, #2563eb, #4f46e5, #16a34a)',
              color: '#fff',
              fontWeight: 'bold',
              px: 5,
              py: 1.8,
              borderRadius: '999px',
              fontSize: '16px',
              textTransform: 'none',
              boxShadow: '0 6px 16px rgba(0,0,0,0.2)',
              '&:hover': {
                background:
                  'linear-gradient(to right, #1d4ed8, #4338ca, #15803d)',
                boxShadow: '0 8px 20px rgba(0,0,0,0.25)',
              },
              mb: 6,
            }}
          >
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
            sx={{
              width: { xs: 160, sm: 220, md: 260 },
              filter: 'drop-shadow(0 6px 16px rgba(0,0,0,0.3))',
              transition: 'all 0.3s ease',
              '&:hover': { transform: 'scale(1.05)' },
            }}
          />
        </motion.div>
      </Box>
    </Box>
  );
};

export default Home;
