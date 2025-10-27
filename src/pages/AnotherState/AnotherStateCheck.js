import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import {
  pageContainer,
  cardBox,
  messageText,
  buttonGroup,
  noButton,
  yesButton,
} from './anotherStateCheckStyles';

const AnotherStateCheck = () => {
  const navigate = useNavigate();

  return (
    <Box sx={pageContainer}>
      <Box sx={cardBox}>
        <Typography sx={messageText}>
          Got employees in another state? <br />
          Leave laws can vary based on location. <br />
          Want to check compliance for another state?
        </Typography>

        <Box sx={buttonGroup}>
          <Button
            variant="outlined"
            sx={noButton}
            onClick={() => navigate('/dashboard')}
          >
            No
          </Button>

          <Button
            variant="contained"
            sx={yesButton}
            onClick={() => navigate('/dashboard')}
          >
            Yes
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default AnotherStateCheck;
