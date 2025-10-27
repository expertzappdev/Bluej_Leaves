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
import bgImage from '../../assets/bluej_leaves.webp';
import {
  dashboardContainer,
  overlayGradient,
  contentWrapper,
  cardWrapper,
  logoStyle,
  titleStyle,
  subtitleStyle,
  labelStyle,
  formControlStyle,
  selectStyle,
  textFieldStyle,
  buttonStyle,
} from './dashboardStyles';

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
    <Box sx={dashboardContainer(bgImage)}>
      <Box sx={overlayGradient} />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={contentWrapper}
      >
        <Box sx={cardWrapper}>
          {/* Logo */}
          <Box
            component="img"
            src="https://res.cloudinary.com/glide/image/fetch/f_auto,w_500,c_limit/https%3A%2F%2Fstorage.googleapis.com%2Fglide-prod.appspot.com%2Fuploads-v2%2F4HId3mD42ekY0daLiiBR%2Fpub%2Fr3MRuJb04hKhV39rQpwG%2FPNG-01-01.png"
            alt="Logo"
            sx={logoStyle}
          />

          {/* Title */}
          <Typography sx={titleStyle}>Compliance Dashboard</Typography>

          {/* Subtitle */}
          <Typography sx={subtitleStyle}>
            Here’s where your company stands based on your team size and location.
          </Typography>

          {/* Form */}
          <Box textAlign="left">
            {/* State Dropdown */}
            <Typography variant="subtitle2" sx={labelStyle}>
              State your company operates in
            </Typography>

            <FormControl fullWidth variant="outlined" sx={formControlStyle}>
              <InputLabel>State</InputLabel>
              <Select
                value={state}
                onChange={(e) => setState(e.target.value)}
                label="State"
                sx={selectStyle}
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
            <Typography variant="subtitle2" sx={labelStyle}>
              How many employees in this state?
            </Typography>

            <TextField
              fullWidth
              variant="outlined"
              type="number"
              placeholder="Enter employee count"
              value={employees}
              onChange={(e) => setEmployees(e.target.value)}
              sx={textFieldStyle}
            />

            {/* Submit Button */}
            <Box textAlign="center">
              <Button onClick={handleSubmit} variant="contained" sx={buttonStyle}>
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
