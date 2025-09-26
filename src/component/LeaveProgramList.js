import React from "react";
import { Box, Typography, Divider } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const LeaveProgramList = ({ programs }) => {
  if (!programs || programs.length === 0) {
    return (
      <Typography
        sx={{ textAlign: "center", color: "text.secondary", mt: 2 }}
      >
        No compliance data available yet.
      </Typography>
    );
  }

  return (
    <Box>
      {programs.map((prog, idx) => (
        <Box
          key={idx}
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
          {/* Program Title */}
          <Typography
            variant="h6"
            sx={{
              fontWeight: "bold",
              mb: 1,
              fontSize: "1.1rem",
              color: "#111827",
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <CheckCircleIcon sx={{ color: "#2563eb", fontSize: "1.2rem" }} />
            {prog.title}
          </Typography>

          <Divider sx={{ mb: 2 }} />

          {/* Program Description */}
          {Array.isArray(prog.description) &&
            prog.description.map((item, itemIdx) => (
              <Box key={itemIdx} sx={{ mb: 2 }}>
                {item.heading && (
                  <Typography
                    component="div"
                    sx={{
                      fontWeight: "600",
                      color: "#1E3A8A",
                      mb: 0.5,
                      fontSize: "0.95rem",
                    }}
                  >
                    {item.heading}
                  </Typography>
                )}
                {item.detail && (
                  <Typography
                    component="div"
                    sx={{
                      color: "text.secondary",
                      fontSize: "0.9rem",
                      lineHeight: 1.6,
                      whiteSpace: "pre-line",
                    }}
                  >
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
