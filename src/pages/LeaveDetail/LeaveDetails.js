import React, { useEffect, useState } from "react";
import { Box, Typography, Button, CircularProgress } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import LeaveProgramCard from "../../component/LeaveProgram/LeaveProgramCard";
import { useLocation, useNavigate } from "react-router-dom";
import AnimatedCardWrapper from "../../component/AnimatedWrapper/AnimatedCardWrapper";
import {
  leaveContainer,
  headerBox,
  logoStyle,
  headerTitle,
  headerSubtitle,
  cardWrapper,
  cardTitle,
  navSection,
  nextButton,
  disclaimerBox,
  disclaimerText,
} from "./leaveDetailsStyles";

import { getFirestore, doc, getDoc } from "firebase/firestore";
import { app } from "../../firebase";

const db = getFirestore(app);

const stateRules = {
  California: [
    { max: 4, key: "small" },
    { min: 5, key: "large" },
  ],
  "New York": [{ min: 1, key: "any" }],
  "New Jersey": [
    { min: 1, max: 29, key: "small" },
    { min: 30, key: "large" },
  ],
  Massachusetts: [
    { min: 1, max: 10, key: "small" },
    { min: 11, max: 24, key: "medium" },
    { min: 25, key: "large" },
  ],
  Connecticut: [{ min: 1, key: "any" }],
  Washington: [
    { min: 1, max: 49, key: "small" },
    { min: 50, key: "large" },
  ],
  Colorado: [
    { min: 1, max: 9, key: "small" },
    { min: 10, key: "large" },
  ],
  Oregon: [
    { max: 24, key: "small" },
    { min: 25, key: "large" },
  ],
  Default: [{ key: "any" }],
};

function pickSize(state, count) {
  const rules = stateRules[state] || stateRules.Default;
  const match = rules.find(
    (r) =>
      (r.min === undefined || count >= r.min) &&
      (r.max === undefined || count <= r.max)
  );
  return match?.key || "any";
}

const LeaveDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [direction, setDirection] = useState(0);
  const [programsToShow, setProgramsToShow] = useState([]);
  const [loading, setLoading] = useState(true);
  const { selectedState: p1, employeeCount: p2 } = location.state || {};

  // Redirect if invalid state/employeeCount
  useEffect(() => {
    if (!p1 || p2 === undefined) {
      navigate("/");
    }
  }, [p1, p2, navigate]);

  // Fetch from Firestore
  useEffect(() => {
      console.log('fetch program calling')

    async function fetchPrograms() {
      setLoading(true);
      try {
        const sizeKey = pickSize(p1, Number(p2));
        const docRef = doc(db, "states", p1, "leavePrograms", sizeKey);
        const snap = await getDoc(docRef);

        if (snap.exists()) {
          console.log("snap.data()",snap.data())
          setProgramsToShow(snap.data().items || []);
        } else {
          const fallbackRef = doc(db, "states", "Default", "leavePrograms", "any");
          const fallbackSnap = await getDoc(fallbackRef);
          setProgramsToShow(
            fallbackSnap.exists() ? fallbackSnap.data().items || [] : []
          );
        }
      } catch (err) {
                setLoading(false);

        console.error("Error fetching leave programs:", err);
        setProgramsToShow([]);
      } finally {
        setLoading(false);
      }
    }

    fetchPrograms();
  }, [p1, p2]);

  // if (!p1 || p2 === undefined) {
  //   // You already navigated away in useEffect; this stops render flicker
  //   return null;
  // }

  return (
    <Box sx={leaveContainer}>
      <Box sx={headerBox}>
        <Box
          component="img"
          src="https://res.cloudinary.com/glide/image/fetch/f_auto,w_500,c_limit/https%3A%2F%2Fstorage.googleapis.com%2Fglide-prod.appspot.com%2Fuploads-v2%2F4HId3mD42ekY0daLiiBR%2Fpub%2Fr3MRuJb04hKhV39rQpwG%2FPNG-01-01.png"
          alt="Logo"
          sx={logoStyle}
        />
        <Typography variant="h6" sx={headerTitle}>
          🗓️ Leave Programs
        </Typography>
        <Typography sx={headerSubtitle}>
          You’ve got <Box component="span">{p2} Employees</Box> in <b>{p1}</b>
        </Typography>
      </Box>

      {loading ? (
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="40vh">
          <CircularProgress />
        </Box>
      ) : (
        <AnimatedCardWrapper direction={direction} uniqueKey={p1 + p2}>
          <Box sx={cardWrapper}>
            <Typography sx={cardTitle}>
              {`Here are the leave programs in ${p1} that may apply to you`}
            </Typography>
            {programsToShow.length > 0 ? (
              programsToShow.map((prog, idx) => (
                <LeaveProgramCard
                  key={idx}
                  title={prog.title}
                  duration={prog.duration}
                  description={prog.description}
                  type={prog.type}
                />
              ))
            ) : (
              <Typography>No leave program data available.</Typography>
            )}
          </Box>
        </AnimatedCardWrapper>
      )}

      <Box sx={navSection}>
        <Button
          variant="contained"
          endIcon={<ArrowForwardIcon />}
          sx={nextButton}
          onClick={() => {
            setDirection(1);
            navigate("/responsibility", {
              state: { selectedState: p1, employeeCount: Number(p2) },
            });
          }}
        >
          Next
        </Button>

        <Box sx={disclaimerBox}>
          <Typography variant="caption" display="block" sx={disclaimerText}>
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
