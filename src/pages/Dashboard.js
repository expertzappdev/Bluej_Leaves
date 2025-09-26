import React from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  MenuItem,
  InputLabel,
  FormControl,
  Select,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import bgImage from '../assets/bluej_leaves.webp';

const Dashboard = () => {
  const [state, setState] = React.useState('');
  const [employees, setEmployees] = React.useState('');
  const navigate = useNavigate();

  const handleSubmit = () => {
    if (state && employees) {
      navigate('/leave', {
        state: {
          selectedState: state,
          employeeCount: Number(employees),
        },
      });
    } else {
      alert('Please fill both fields');
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        px: 2,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Overlay gradient */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(to bottom right, rgba(30, 58, 138, 0.8), rgba(6, 95, 70, 0.8))',
          zIndex: 0,
        }}
      />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{ width: '100%', maxWidth: 600, zIndex: 1 }}
      >
        <Box
          sx={{
            p: 4,
            borderRadius: '24px',
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(14px)',
            border: '1px solid rgba(255,255,255,0.2)',
            boxShadow: '0 8px 20px rgba(0,0,0,0.25)',
            textAlign: 'center',
          }}
        >
          {/* Logo */}
          <Box
            component="img"
            src="https://res.cloudinary.com/glide/image/fetch/f_auto,w_500,c_limit/https%3A%2F%2Fstorage.googleapis.com%2Fglide-prod.appspot.com%2Fuploads-v2%2F4HId3mD42ekY0daLiiBR%2Fpub%2Fr3MRuJb04hKhV39rQpwG%2FPNG-01-01.png"
            alt="Logo"
            sx={{
              width: 90,
              height: 90,
              borderRadius: '50%',
              mb: 2,
              boxShadow: '0 6px 16px rgba(0,0,0,0.25)',
            }}
          />

          {/* Title */}
          <Typography
            fontWeight="700"
            sx={{
              fontFamily: '"Montserrat", sans-serif',
              fontSize: { xs: '22px', sm: '28px' },
              color: '#fff',
              mb: 1,
            }}
          >
            Compliance Dashboard
          </Typography>

          {/* Subtitle */}
          <Typography
            sx={{
              color: '#e5e7eb',
              mb: 4,
              fontSize: '0.95rem',
              fontFamily: '"Montserrat", sans-serif',
              maxWidth: 460,
              mx: 'auto',
            }}
          >
            Here’s where your company stands based on your team size and
            location.
          </Typography>

          {/* Form */}
          <Box textAlign="left">
            {/* State Dropdown */}
            <Typography
              variant="subtitle2"
              color="#fff"
              sx={{ mb: 1, fontFamily: '"Montserrat", sans-serif' }}
            >
              State your company operates in
            </Typography>

            <FormControl fullWidth variant="outlined" sx={{ mb: 3 }}>
              <InputLabel sx={{ color: '#fff' }}>State</InputLabel>
              <Select
                value={state}
                onChange={(e) => setState(e.target.value)}
                label="State"
                sx={{
                  backgroundColor: 'rgba(255, 255, 255, 0.15)',
                  color: '#fff',
                  borderRadius: 2,
                  '& .MuiSvgIcon-root': {
                    color: '#fff',
                  },
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'rgba(255,255,255,0.4)',
                  },
                  '&:hover .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#fff',
                  },
                }}
              >
                <MenuItem value="California">California</MenuItem>
                <MenuItem value="Colorado">Colorado</MenuItem>
                <MenuItem value="New York">New York</MenuItem>
                <MenuItem value="New Jersey">New Jersey</MenuItem>
                <MenuItem value="Massachusetts">Massachusetts</MenuItem>
                <MenuItem value="Connecticut">Connecticut</MenuItem>
                <MenuItem value="Washington">Washington</MenuItem>
                <MenuItem value="Oregon">Oregon</MenuItem>
              </Select>
            </FormControl>

            {/* Employee Count */}
            <Typography
              variant="subtitle2"
              color="#fff"
              sx={{ mb: 1, fontFamily: '"Montserrat", sans-serif' }}
            >
              How many employees in this state?
            </Typography>
            <TextField
              fullWidth
              variant="outlined"
              type="number"
              placeholder="Enter employee count"
              value={employees}
              onChange={(e) => setEmployees(e.target.value)}
              sx={{
                backgroundColor: 'rgba(255, 255, 255, 0.15)',
                borderRadius: 2,
                mb: 4,
                input: { color: '#fff' },
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: 'rgba(255,255,255,0.4)',
                },
                '&:hover .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#fff',
                },
              }}
            />

            {/* Submit Button */}
            <Box textAlign="center">
              <Button
                onClick={handleSubmit}
                variant="contained"
                sx={{
                  background:
                    'linear-gradient(to right, #2563eb, #4f46e5, #16a34a)',
                  color: '#fff',
                  fontWeight: '600',
                  borderRadius: '999px',
                  textTransform: 'none',
                  px: 5,
                  py: 1.5,
                  fontSize: '15px',
                  fontFamily: '"Montserrat", sans-serif',
                  boxShadow: '0 6px 16px rgba(0,0,0,0.25)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    background:
                      'linear-gradient(to right, #1d4ed8, #4338ca, #15803d)',
                    transform: 'translateY(-2px)',
                  },
                }}
              >
                Show me what applies
              </Button>
            </Box>
          </Box>
        </Box>
      </motion.div>
    </Box>
  );
};

export default Dashboard;
