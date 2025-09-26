import React from "react";
import { Box, Typography, Button } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowBack";
import ArrowBackwardIcon from "@mui/icons-material/ArrowForward";
import LeaveProgramList from "../component/LeaveProgramList";
import { leavePrograms } from "../component/data";
import { useLocation, useNavigate } from "react-router-dom";
import AnimatedCardWrapper from "../component/AnimatedCardWrapper";

const LeaveDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [direction, setDirection] = React.useState(0);

  const { selectedState: p1, employeeCount: p2 } = location.state || {};
  if (!p1 || p2 === undefined) {
    navigate("/");
    return null;
  }

  const key = p1.replace(/\s+/g, "");
  const stateData = leavePrograms[key] || leavePrograms.Default;

  let programsToShow = [];
  if (p1 === "California" && p2 <= 4) {
    programsToShow = stateData.small;
  } else if (p1 === "California" && p2 > 4) {
    programsToShow = stateData.large;
  } else if (p1 === "New York" && p2 > 0) {
    programsToShow = stateData.any;
  } else if (p1 === "New Jersey" && p2 > 0 && p2 < 30) {
    programsToShow = stateData.small;
  } else if (p1 === "New Jersey" && p2 >= 30) {
    programsToShow = stateData.large;
  } else if (p1 === "Massachusetts" && p2 > 0) {
    programsToShow = stateData.any;
  } else if (p1 === "Connecticut" && p2 < 50) {
    programsToShow = stateData.small;
  } else if (p1 === "Connecticut" && p2 > 49) {
    programsToShow = stateData.large;
  } else if (p1 === "Washington" && p2 > 0 && p2 < 50) {
    programsToShow = stateData.small;
  } else if (p1 === "Washington" && p2 > 49) {
    programsToShow = stateData.large;
  } else if (p1 === "Colorado" && p2 > 0 && p2 < 10) {
    programsToShow = stateData.small;
  } else if (p1 === "Colorado" && p2 > 9) {
    programsToShow = stateData.large;
  } else if (p1 === "Oregon" && p2 <= 24) {
    programsToShow = stateData.small;
  } else if (p1 === "Oregon" && p2 >= 25) {
    programsToShow = stateData.large;
  } else if (p1 === "Illinois" && p2 >= 1) {
    programsToShow = stateData.any;
  } else if (p1 === "Washington, D.C." && p2 >= 1) {
    programsToShow = stateData.any;
  } else {
    programsToShow = stateData.any || leavePrograms.Default.any;
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top left, #eef2ff 20%, #f9fafb 80%)",
        py: 6,
        px: 2,
      }}
    >
      {/* Hero Header Card */}
      <Box
        sx={{
          maxWidth: 520,
          mx: "auto",
          p: 4,
          borderRadius: "24px",
          background: "rgba(255, 255, 255, 0.85)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(255,255,255,0.3)",
          boxShadow: "0 12px 32px rgba(0,0,0,0.15)",
          textAlign: "center",
          mb: 6,
        }}
      >
        <Box
          component="img"
          src="https://res.cloudinary.com/glide/image/fetch/f_auto,w_500,c_limit/https%3A%2F%2Fstorage.googleapis.com%2Fglide-prod.appspot.com%2Fuploads-v2%2F4HId3mD42ekY0daLiiBR%2Fpub%2Fr3MRuJb04hKhV39rQpwG%2FPNG-01-01.png"
          alt="Logo"
          sx={{
            width: 90,
            height: 90,
            borderRadius: "50%",
            mb: 2,
            boxShadow: "0 6px 16px rgba(0,0,0,0.2)",
          }}
        />
        <Typography
          variant="h5"
          sx={{ fontWeight: "700", color: "#1E3A8A", mb: 1 }}
        >
        📋 Responsibility

        </Typography>
        <Typography sx={{ color: "#475569", fontSize: "1rem" }}>
          You’ve got{" "}
          <Box component="span" sx={{ fontWeight: "bold", color: "#111827" }}>
            {p2} Employees
          </Box>{" "}
          in <b>{p1}</b>
        </Typography>
      </Box>

      {/* Main Content with Animation */}
      <AnimatedCardWrapper direction={direction} uniqueKey={p1 + p2}>
        <Box
          sx={{
            borderRadius: "20px",
            p: 4,
            maxWidth: 500,
            mx: "auto",
            background: "rgba(255, 255, 255, 0.9)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255,255,255,0.2)",
            boxShadow: "0 10px 28px rgba(0,0,0,0.15)",
          }}
        >
          {/* <Typography
            variant="h5"
            sx={{
              fontWeight: "bold",
              textAlign: "center",
              mb: 3,
              color: "#1E3A8A",
              fontFamily: "Poppins, Arial, sans-serif",
            }}
          >
            📋 Responsibility
          </Typography> */}

          <LeaveProgramList programs={programsToShow} />
        </Box>
      </AnimatedCardWrapper>

      {/* Navigation */}
      <Box sx={{ mt: 6, textAlign: "center", maxWidth: 700, mx: "auto", pb: 4 }}>
      
 <Box
  sx={{
    mt: 6,
    maxWidth: 580,
    mx: "auto",
    pb: 4,
    display: "flex",
    justifyContent: "space-between", // 👈 pushes them apart
    alignItems: "center",
  }}
>
  <Button
    variant="contained"
    startIcon={<ArrowForwardIcon />}
    sx={{
      textTransform: "none",
      fontSize: "15px",
      fontWeight: "600",
      borderRadius: "30px",
      px: 4,
      py: 1.5,
      background: "linear-gradient(to right, #6b7280, #4b5563, #111827)",
      boxShadow: "0 3px 10px rgba(0,0,0,0.2)",
      transition: "all 0.3s ease",
      "&:hover": {
        transform: "translateY(-2px)",
        background: "linear-gradient(to right, #4b5563, #374151, #0f172a)",
      },
    }}
    onClick={() => {
      setDirection(-1);
      navigate("/leave", {
        state: { selectedState: p1, employeeCount: Number(p2) },
      });
    }}
  >
    Previous
  </Button>

  <Button
    variant="contained"
    endIcon={<ArrowBackwardIcon />}
    sx={{
      textTransform: "none",
      fontSize: "15px",
      fontWeight: "600",
      borderRadius: "30px",
      px: 4,
      py: 1.5,
      background: "linear-gradient(to right, #2563eb, #4f46e5, #16a34a)",
      boxShadow: "0 3px 10px rgba(0,0,0,0.2)",
      transition: "all 0.3s ease",
      "&:hover": {
        transform: "translateY(-2px)",
        background: "linear-gradient(to right, #1d4ed8, #4338ca, #15803d)",
      },
    }}
    onClick={() => {
      setDirection(1);
      navigate("/needtoknow", {
        state: { selectedState: p1, employeeCount: Number(p2) },
      });
    }}
  >
    Next
  </Button>
</Box>
        {/* Disclaimer */}
        <Box
          sx={{
            mt: 4,
            px: 3,
            py: 2,
            backgroundColor: "rgba(249,250,251,0.9)",
            borderRadius: "16px",
            maxWidth: 520,
            mx: "auto",
            boxShadow: "inset 0 1px 3px rgba(0,0,0,0.08)",
          }}
        >
          <Typography
            variant="caption"
            display="block"
            color="text.secondary"
            sx={{ fontSize: "12px", lineHeight: 1.6 }}
          >
            ⚖️ For informational purposes only. This does not constitute legal
            advice. Always confirm requirements with your legal or compliance
            team.
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default LeaveDetails;
