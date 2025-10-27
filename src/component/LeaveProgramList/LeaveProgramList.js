import React from 'react';
import { Box, Typography, Divider } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import {
  listContainer,
  programCard,
  programTitle,
  programIcon,
  divider,
  descriptionBlock,
  headingText,
  detailText,
} from './leaveProgramListStyles';

const LeaveProgramList = ({ programs }) => {
  if (!programs || programs.length === 0) {
    return (
      <Typography sx={{ textAlign: 'center', color: 'text.secondary', mt: 2 }}>
        No compliance data available yet.
      </Typography>
    );
  }

  return (
    <Box sx={listContainer}>
      {programs.map((prog, idx) => (
        <Box key={idx} sx={programCard}>
          {/* Program Title */}
          <Typography variant="h6" sx={programTitle}>
            <CheckCircleIcon sx={programIcon} />
            {prog.title}
          </Typography>

          <Divider sx={divider} />

          {/* Program Description */}
          {Array.isArray(prog.description) &&
            prog.description.map((item, itemIdx) => (
              <Box key={itemIdx} sx={descriptionBlock}>
                {item.heading && (
                  <Typography component="div" sx={headingText}>
                    {item.heading}
                  </Typography>
                )}
                {item.detail && (
                  <Typography component="div" sx={detailText}>
                    {item.detail}
                  </Typography>
                )}
              </Box>
            ))}
        </Box>
      ))}
    </Box>
  );
};

export default LeaveProgramList;
