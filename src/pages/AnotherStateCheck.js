// src/components/AnotherStateCheck.js

import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

const AnotherStateCheck = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top left, #eef2ff 20%, #f9fafb 80%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
      }}
    >
      {/* Card */}
      <Box
        sx={{
          maxWidth: 480,
          p: 4,
          borderRadius: "20px",
          background: "rgba(255, 255, 255, 0.9)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(255,255,255,0.25)",
          boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
          textAlign: "center",
        }}
      >
        <Typography
          sx={{
            fontSize: "1.1rem",
            fontWeight: "600",
            mb: 3,
            color: "#111827",
            lineHeight: 1.6,
          }}
        >
          Got employees in another state? <br />
          Leave laws can vary based on location. <br />
          Want to check compliance for another state?
        </Typography>

        {/* Buttons */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            gap: 2,
            mt: 2,
          }}
        >
          <Button
            variant="outlined"
            sx={{
              borderRadius: "30px",
              px: 4,
              py: 1.2,
              fontWeight: "600",
              textTransform: "none",
              borderColor: "#d1d5db",
              color: "#374151",
              background: "#fff",
              "&:hover": {
                backgroundColor: "#f3f4f6",
              },
            }}
            onClick={() => navigate("/dashboard")} // ❌ No → back to dashboard
          >
            No
          </Button>

          <Button
            variant="contained"
            sx={{
              borderRadius: "30px",
              px: 4,
              py: 1.2,
              fontWeight: "600",
              textTransform: "none",
              background:
                "linear-gradient(to right, #2563eb, #4f46e5, #16a34a)",
              boxShadow: "0 3px 10px rgba(0,0,0,0.2)",
              "&:hover": {
                transform: "translateY(-2px)",
                background:
                  "linear-gradient(to right, #1d4ed8, #4338ca, #15803d)",
              },
            }}
            onClick={() => navigate("/dashboard")} // ✅ Yes → go to dashboard (or form again)
          >
            Yes
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default AnotherStateCheck;
