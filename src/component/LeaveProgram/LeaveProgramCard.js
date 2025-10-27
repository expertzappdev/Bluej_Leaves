import React from 'react';
import { Box, Typography } from '@mui/material';
import {
  cardContainer,
  cardHeader,
  titleText,
  typePill,
  durationText,
  descriptionText,
} from './leaveProgramCardStyles';

const LeaveProgramCard = ({ title, duration, description, type }) => {
  return (
    <Box sx={cardContainer}>
      <Box sx={cardHeader}>
        <Typography sx={titleText}>{title}</Typography>

        {type && (
          <Typography sx={typePill}>
            {type}
          </Typography>
        )}
      </Box>

      {duration && (
        <Typography sx={durationText}>
          {duration}
        </Typography>
      )}

      {description && (
        <Typography sx={descriptionText}>
          {description}
        </Typography>
      )}
    </Box>
  );
};

export default LeaveProgramCard;
