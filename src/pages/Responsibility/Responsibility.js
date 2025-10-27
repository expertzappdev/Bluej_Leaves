import React, { useEffect, useState } from "react";
import { Box, Typography, Button, CircularProgress } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ArrowBackwardIcon from "@mui/icons-material/ArrowBack";
import LeaveProgramList from "../../component/LeaveProgramList/LeaveProgramList";
import AnimatedCardWrapper from "../../component/AnimatedWrapper/AnimatedCardWrapper";
import { useLocation, useNavigate } from "react-router-dom";
import { getFirestore, doc, getDoc } from "firebase/firestore";
import { app } from "../../firebase";
import {
  container,
  heroCard,
  logoStyle,
  heroTitle,
  heroSubtitle,
  cardWrapper,
  navSection,
  prevButton,
  nextButton,
  disclaimerBox,
  disclaimerText,
} from "./responsibilityStyles";

const db = getFirestore(app);

const Responsibility = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [direction, setDirection] = useState(0);
  const [programsToShow, setProgramsToShow] = useState([]);
  const [loading, setLoading] = useState(true);

  const { selectedState: p1, employeeCount: p2 } = location.state || {};

  // Handle invalid navigation (redirect)
  useEffect(() => {
    if (!p1 || p2 === undefined) {
      navigate("/");
    }
  }, [p1, p2, navigate]);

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
    Massachusetts: [{ min: 1, key: "any" }],
    Connecticut: [
      { max: 49, key: "small" },
      { min: 50, key: "large" },
    ],
    Washington: [
      { max: 49, key: "small" },
      { min: 50, key: "large" },
    ],
    Colorado: [
      { max: 9, key: "small" },
      { min: 10, key: "large" },
    ],
    Oregon: [
      { max: 24, key: "small" },
      { min: 25, key: "large" },
    ],
    Illinois: [{ key: "any" }],
    "Washington, D.C.": [{ key: "any" }],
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

  useEffect(() => {
    async function fetchResponsibility() {
      setLoading(true);
      try {
        const sizeKey = pickSize(p1, Number(p2));
        const docRef = doc(db, "states", p1, "responsibility", sizeKey);
        const snap = await getDoc(docRef);

        if (snap.exists()) {
          console.log("✅ Responsibility data:", snap.data());
          setProgramsToShow(snap.data().items || []);
        } else {
          const fallbackRef = doc(db, "states", "Default", "responsibility", "any");
          const fallbackSnap = await getDoc(fallbackRef);
          setProgramsToShow(
            fallbackSnap.exists() ? fallbackSnap.data().items || [] : []
          );
        }
      } catch (err) {
        console.error("🔥 Error fetching responsibility data:", err);
        setProgramsToShow([]);
      } finally {
        setLoading(false);
      }
    }

    if (p1 && p2 !== undefined) fetchResponsibility();
  }, [p1, p2]);

  if (!p1 || p2 === undefined) return null; // safe guard

  return (
    <Box sx={container}>
      <Box sx={heroCard}>
        <Box
          component="img"
          src="https://res.cloudinary.com/glide/image/fetch/f_auto,w_500,c_limit/https%3A%2F%2Fstorage.googleapis.com%2Fglide-prod.appspot.com%2Fuploads-v2%2F4HId3mD42ekY0daLiiBR%2Fpub%2Fr3MRuJb04hKhV39rQpwG%2FPNG-01-01.png"
          alt="Logo"
          sx={logoStyle}
        />
        <Typography variant="h5" sx={heroTitle}>
          📋 Responsibility
        </Typography>
        <Typography sx={heroSubtitle}>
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
            <LeaveProgramList programs={programsToShow} />
          </Box>
        </AnimatedCardWrapper>
      )}

      <Box sx={navSection}>
        <Button
          variant="contained"
          startIcon={<ArrowBackwardIcon />}
          sx={prevButton}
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
          endIcon={<ArrowForwardIcon />}
          sx={nextButton}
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

      <Box sx={disclaimerBox}>
        <Typography variant="caption" display="block" sx={disclaimerText}>
          ⚖️ For informational purposes only. This does not constitute legal
          advice. Always confirm requirements with your legal or compliance
          team.
        </Typography>
      </Box>
    </Box>
  );
};

export default Responsibility;
