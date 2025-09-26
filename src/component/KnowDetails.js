// src/components/KnowDetails.js

import React from "react";
import { Box, Typography, Button ,Divider,Dialog,
  DialogContent,
  TextField,} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ArrowBackwardIcon from "@mui/icons-material/ArrowBack";
import { useLocation, useNavigate } from "react-router-dom";
import { leaveKnow } from "./needKnow";
import AnimatedCardWrapper from "./AnimatedCardWrapper";
import LightbulbIcon from "@mui/icons-material/Lightbulb";

// This component renders the list of "need to know" items
const KnowList = ({ items }) => {
  if (!items || items.length === 0) {
    return (
      <Typography sx={{ textAlign: "center", color: "text.secondary", mt: 2 }}>
        No information available.
      </Typography>
    );
  }

  return (
    <Box>
      {items.map((item, idx) => (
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
<LightbulbIcon sx={{ color: "#facc15", fontSize: "1.2rem" }} />
            {item.title}
          </Typography>
                    <Divider sx={{ mb: 2 }} />

          {/* <Typography
            variant="h6"
            sx={{
              fontWeight: "bold",
              mb: 2,
              fontSize: "1.2rem",
              color: "#111827",
            }}
          >
            {item.title}
          </Typography> */}

          {Array.isArray(item.description) &&
            item.description.map((desc, descIdx) => (
              <Box key={descIdx} sx={{ mb: 2 }}>
                {/* Heading + detail */}
                <Box sx={{ display: "flex", flexDirection: "column" }}>
                  {desc.heading && (
                    <Typography
                      component="span"
                      sx={{ fontWeight: "600", color: "#1E3A8A" }}
                    >
                      {desc.heading}
                    </Typography>
                  )}
                  {desc.detail && (
                    <Typography
                      component="span"
                      sx={{
                        color: "text.secondary",
                        fontSize: "0.9rem",
                        lineHeight: 1.5,
                      }}
                    >
                      {desc.detail}
                    </Typography>
                  )}
                </Box>

                {/* Notes */}
                {desc.note &&
                  Array.isArray(desc.note) &&
                  desc.note.map((noteItem, noteIdx) => (
                    <Box key={`${descIdx}-${noteIdx}`} sx={{ mt: 1 }}>
                      {noteItem.heading && (
                        <Typography
                          component="span"
                          sx={{ fontWeight: "600", color: "#374151" }}
                        >
                          {noteItem.heading}:{" "}
                        </Typography>
                      )}
                      {noteItem.detail && (
                        <Typography
                          component="span"
                          sx={{
                            color: "text.secondary",
                            display: "inline",
                            fontSize: "0.85rem",
                          }}
                        >
                          {noteItem.detail}
                        </Typography>
                      )}
                    </Box>
                  ))}
              </Box>
            ))}
        </Box>
      ))}
    </Box>
  );
};

// Main page
const KnowDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [direction, setDirection] = React.useState(0);
  const [open, setOpen] = React.useState(false); // popup state
  const [email, setEmail] = React.useState("");

  const { selectedState: p1, employeeCount: p2 } = location.state || {};
  if (!p1 || p2 === undefined) {
    navigate("/");
    return null;
  }

  const key = p1.replace(/\s+/g, "");
  const stateData = leaveKnow[key] || leaveKnow.Default;

  let itemsToShow = [];
  if (p1 === "California" && p2 <= 4) {
    itemsToShow = stateData.small;
  } else if (p1 === "California" && p2 >= 5) {
    itemsToShow = stateData.large;
  } else if (p1 === "Massachusetts" && p2 >= 1 && p2 <= 10) {
    itemsToShow = stateData.small;
  } else if (p1 === "Massachusetts" && p2 >= 11 && p2 <= 24) {
    itemsToShow = stateData.medium;
  } else if (p1 === "Massachusetts" && p2 > 24) {
    itemsToShow = stateData.large;
  } else if (p1 === "Washington" && p2 > 0 && p2 < 50) {
    itemsToShow = stateData.small;
  } else if (p1 === "Washington" && p2 > 49) {
    itemsToShow = stateData.large;
  } else if (p1 === "Colorado" && p2 > 0 && p2 < 10) {
    itemsToShow = stateData.small;
  } else if (p1 === "Colorado" && p2 > 9) {
    itemsToShow = stateData.large;
  } else if (p1 === "Oregon" && p2 <= 24) {
    itemsToShow = stateData.small;
  } else if (p1 === "Oregon" && p2 >= 25) {
    itemsToShow = stateData.large;
  } else {
    itemsToShow = stateData.any || leaveKnow.Default.any;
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
      {/* Header */}
      <Box
        sx={{
          textAlign: "center",
          maxWidth: 520,
          mx: "auto",
          p: 4,
          borderRadius: "24px",
          background: "rgba(255, 255, 255, 0.85)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(255,255,255,0.3)",
          boxShadow: "0 10px 24px rgba(0,0,0,0.15)",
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
            boxShadow: "0 6px 16px rgba(0,0,0,0.15)",
          }}
        />
        <Typography variant="h6" sx={{ fontWeight: "700", color: "#1E3A8A" }}>
          💡 Need to Know
        </Typography>
        <Typography sx={{ mt: 1, color: "#475569" }}>
          You’ve got{" "}
          <Box component="span" sx={{ fontWeight: "bold", color: "#111827" }}>
            {p2} Employees
          </Box>{" "}
          in <b>{p1}</b>
        </Typography>
      </Box>

      {/* Animated Card Section */}
      <AnimatedCardWrapper direction={direction} uniqueKey={p1 + p2}>
        <Box
          sx={{
            borderRadius: "20px",
            p: 4,
            maxWidth: 520,
            mx: "auto",
            background: "rgba(255, 255, 255, 0.9)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255,255,255,0.25)",
            boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
          }}
        >
          <KnowList items={itemsToShow} />
        </Box>
      </AnimatedCardWrapper>
      <Box textAlign="center" sx={{ mt: 4 }}>
        <Typography
          sx={{
            color: "#2563eb",
            fontWeight: "600",
            cursor: "pointer",
            "&:hover": { textDecoration: "underline" },
          }}
          onClick={() => setOpen(true)}
        >
          Want help coordinating programs?
        </Typography>
      </Box>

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
    startIcon={<ArrowBackwardIcon />}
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
      navigate("/responsibility", {
        state: { selectedState: p1, employeeCount: Number(p2) },
      });
    }}
  >
    Previous
  </Button>

  <Button
    variant="contained"
    endIcon={<ArrowForwardIcon />}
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
      navigate("/anotherstate", {
        state: { selectedState: p1, employeeCount: Number(p2) },
      });
    }}
  >
    Next
  </Button>
</Box>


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
        <Dialog open={open} onClose={() => setOpen(false)} maxWidth="xs" fullWidth>
        <DialogContent
          sx={{
            textAlign: "center",
            p: 4,
            background: "linear-gradient(to bottom, #f9fafb, #eef2ff)",
          }}
        >
          {/* Logo */}
          <Box
            component="img"
            src="https://res.cloudinary.com/glide/image/fetch/f_auto,w_500,c_limit/https%3A%2F%2Fstorage.googleapis.com%2Fglide-prod.appspot.com%2Fuploads-v2%2F4HId3mD42ekY0daLiiBR%2Fpub%2Fr3MRuJb04hKhV39rQpwG%2FPNG-01-01.png"
            alt="Logo"
            sx={{
              width: 80,
              height: 80,
              borderRadius: "50%",
              mb: 2,
              boxShadow: "0 6px 16px rgba(0,0,0,0.15)",
            }}
          />
          <Typography variant="h6" sx={{ fontWeight: "700", mb: 2 }}>
            Need help coordinating?
          </Typography>

          {/* Email Input */}
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            sx={{
              mb: 3,
              backgroundColor: "rgba(255,255,255,0.8)",
              borderRadius: 2,
              "& input": { textAlign: "center" },
            }}
          />

          {/* Submit Button */}
          <Button
            variant="contained"
            fullWidth
            sx={{
              background: "linear-gradient(to right, #2563eb, #4f46e5, #16a34a)",
              color: "#fff",
              fontWeight: "600",
              borderRadius: "999px",
              textTransform: "none",
              px: 5,
              py: 1.5,
              "&:hover": {
                background:
                  "linear-gradient(to right, #1d4ed8, #4338ca, #15803d)",
              },
            }}
            onClick={() => {
              console.log("Submitted email:", email);
              setOpen(false);
            }}
          >
            Submit
          </Button>
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default KnowDetails;
