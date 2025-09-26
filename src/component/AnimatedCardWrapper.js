// src/components/AnimatedCardWrapper.js
import React from "react";
import { motion, AnimatePresence } from "framer-motion";

const cardVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 120 : -120,
    opacity: 0,
    scale: 0.95,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.8, 0.25, 1], // professional cubic-bezier easing
    },
  },
  exit: (direction) => ({
    x: direction < 0 ? 120 : -120,
    opacity: 0,
    scale: 0.95,
    transition: {
      duration: 0.5,
      ease: [0.76, 0, 0.24, 1], // different easing for exit
    },
  }),
};

const AnimatedCardWrapper = ({ direction, uniqueKey, children }) => {
  return (
    <AnimatePresence mode="wait" custom={direction}>
      <motion.div
        key={uniqueKey}
        custom={direction}
        variants={cardVariants}
        initial="enter"
        animate="center"
        exit="exit"
        style={{ width: "100%" }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

export default AnimatedCardWrapper;
