import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  Divider,
  Dialog,
  DialogContent,
  TextField,
  CircularProgress,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ArrowBackwardIcon from "@mui/icons-material/ArrowBack";
import LightbulbIcon from "@mui/icons-material/Lightbulb";
import { useLocation, useNavigate } from "react-router-dom";
import AnimatedCardWrapper from "../../component/AnimatedWrapper/AnimatedCardWrapper";
import {
  knowContainer,
  headerBox,
  logoStyle,
  headerTitle,
  headerSubtitle,
  cardWrapper,
  infoCard,
  infoTitle,
  infoHeading,
  infoDetail,
  infoNoteHeading,
  infoNoteDetail,
  helpText,
  navSection,
  prevButton,
  nextButton,
  disclaimerBox,
  disclaimerText,
  dialogContent,
  dialogLogo,
  dialogTitle,
  emailField,
  dialogSubmit,
} from "./knowDetailsStyles";

// Firestore imports
import { getFirestore, doc, getDoc } from "firebase/firestore";
import { app } from "../../firebase";

const db = getFirestore(app);

// Helper for selecting small/large/medium document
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

// Component for rendering items
const KnowList = ({ items }) => {
  if (!items || items.length === 0)
    return (
      <Typography sx={{ textAlign: "center", color: "text.secondary", mt: 2 }}>
        No information available.
      </Typography>
    );

  return (
    <Box>
      {items.map((item, idx) => (
        <Box key={idx} sx={infoCard}>
          <Typography variant="h6" sx={infoTitle}>
            <LightbulbIcon sx={{ color: "#facc15", fontSize: "1.2rem" }} />
            {item.title}
          </Typography>
          <Divider sx={{ mb: 2 }} />
          {Array.isArray(item.description) &&
            item.description.map((desc, i) => (
              <Box key={i} sx={{ mb: 2 }}>
                <Box sx={{ display: "flex", flexDirection: "column" }}>
                  {desc.heading && (
                    <Typography component="span" sx={infoHeading}>
                      {desc.heading}
                    </Typography>
                  )}
                  {desc.detail && (
                    <Typography component="span" sx={infoDetail}>
                      {desc.detail}
                    </Typography>
                  )}
                </Box>
                {desc.note &&
                  desc.note.map((note, j) => (
                    <Box key={`${i}-${j}`} sx={{ mt: 1 }}>
                      {note.heading && (
                        <Typography component="span" sx={infoNoteHeading}>
                          {note.heading}:{" "}
                        </Typography>
                      )}
                      {note.detail && (
                        <Typography component="span" sx={infoNoteDetail}>
                          {note.detail}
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

const KnowDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [direction, setDirection] = useState(0);
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [itemsToShow, setItemsToShow] = useState([]);

  const { selectedState: p1, employeeCount: p2 } = location.state || {};

  // Redirect if no state data
  useEffect(() => {
    if (!p1 || p2 === undefined) navigate("/");
  }, [p1, p2, navigate]);

  // Firestore Fetch
  useEffect(() => {
    async function fetchLeaveKnow() {
      setLoading(true);
      try {
        const sizeKey = pickSize(p1, Number(p2));
        const docRef = doc(db, "states", p1, "leaveKnow", sizeKey);
        const snap = await getDoc(docRef);

        if (snap.exists()) {
          console.log("✅ leaveKnow data:", snap.data());
          setItemsToShow(snap.data().items || []);
        } else {
          const fallbackRef = doc(db, "states", "Default", "leaveKnow", "any");
          const fallbackSnap = await getDoc(fallbackRef);
          setItemsToShow(
            fallbackSnap.exists() ? fallbackSnap.data().items || [] : []
          );
        }
      } catch (err) {
        console.error("🔥 Error fetching leaveKnow data:", err);
        setItemsToShow([]);
      } finally {
        setLoading(false);
      }
    }

    if (p1 && p2 !== undefined) fetchLeaveKnow();
  }, [p1, p2]);

  if (!p1 || p2 === undefined) return null;

  return (
    <Box sx={knowContainer}>
      <Box sx={headerBox}>
        <Box
          component="img"
          src="https://res.cloudinary.com/glide/image/fetch/f_auto,w_500,c_limit/https%3A%2F%2Fstorage.googleapis.com%2Fglide-prod.appspot.com%2Fuploads-v2%2F4HId3mD42ekY0daLiiBR%2Fpub%2Fr3MRuJb04hKhV39rQpwG%2FPNG-01-01.png"
          alt="Logo"
          sx={logoStyle}
        />
        <Typography variant="h6" sx={headerTitle}>
          💡 Need to Know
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
            <KnowList items={itemsToShow} />
          </Box>
        </AnimatedCardWrapper>
      )}

      <Typography sx={helpText} onClick={() => setOpen(true)}>
        Want help coordinating programs?
      </Typography>

      <Box sx={navSection}>
        <Button
          variant="contained"
          startIcon={<ArrowBackwardIcon />}
          sx={prevButton}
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
          sx={nextButton}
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

      <Box sx={disclaimerBox}>
        <Typography variant="caption" display="block" sx={disclaimerText}>
          ⚖️ For informational purposes only. This does not constitute legal
          advice. Always confirm requirements with your legal or compliance team.
        </Typography>
      </Box>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="xs" fullWidth>
        <DialogContent sx={dialogContent}>
          <Box
            component="img"
            src="https://res.cloudinary.com/glide/image/fetch/f_auto,w_500,c_limit/https%3A%2F%2Fstorage.googleapis.com%2Fglide-prod.appspot.com%2Fuploads-v2%2F4HId3mD42ekY0daLiiBR%2Fpub%2Fr3MRuJb04hKhV39rQpwG%2FPNG-01-01.png"
            alt="Logo"
            sx={dialogLogo}
          />
          <Typography variant="h6" sx={dialogTitle}>
            Need help coordinating?
          </Typography>

          <TextField
            fullWidth
            variant="outlined"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            sx={emailField}
          />

          <Button
            variant="contained"
            fullWidth
            sx={dialogSubmit}
            onClick={() => {
              console.log("📧 Submitted email:", email);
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
