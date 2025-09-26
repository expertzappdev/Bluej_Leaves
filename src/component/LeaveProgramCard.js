// src/components/LeaveProgramCard.js
import React from "react";
import { Box, Typography } from "@mui/material";

const LeaveProgramCard = ({ title, duration, description, type }) => {
  return (
    <Box
      sx={{
        mb: 3,
        p: 3,
        borderRadius: "16px",
        background:
          "linear-gradient(145deg, rgba(255,255,255,0.95), rgba(240,248,255,0.9))",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        transition: "all 0.3s ease",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: "0 6px 18px rgba(0,0,0,0.15)",
        },
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          mb: 1,
        }}
      >
        <Typography
          sx={{ fontWeight: "bold", fontSize: "18px", flex: 1, color: "#111827" }}
        >
          {title}
        </Typography>
        {type && (
          <Typography
            sx={{
              background:
                "linear-gradient(to right, #facc15, #f59e0b)", // yellow/orange pill
              padding: "4px 10px",
              borderRadius: "20px",
              fontWeight: "600",
              fontSize: "12px",
              color: "#1f2937",
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
            }}
          >
            {type}
          </Typography>
        )}
      </Box>

      {duration && (
        <Typography
          sx={{ fontSize: "14px", fontWeight: "600", color: "#1E3A8A", mb: 1 }}
        >
          {duration}
        </Typography>
      )}

      {description && (
        <Typography
          sx={{ fontSize: "14px", color: "#4b5563", lineHeight: 1.6 }}
        >
          {description}
        </Typography>
      )}
    </Box>
  );
};

export default LeaveProgramCard;
