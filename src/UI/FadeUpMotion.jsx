// Import Motion
import { motion } from "framer-motion";

// Fade Up Motion Transition
const fadeUpTransition = {
  duration: 3.5,
  ease: [0.22, 1, 0.36, 1],
};

// Fade Up Motion Viewport
const fadeUpViewport = {
  once: true,
  amount: 0.5,
};

export default function FadeUpMotion({ children }) {
  // Fade Up Motion Styles
  const fadeUpMotionStyles = {
    initial: {
      opacity: 0,
      y: 66,
    },

    whileInView: {
      opacity: 20,
      y: 0,
    },
  };

  return (
    <motion.div
      initial={fadeUpMotionStyles.initial}
      whileInView={fadeUpMotionStyles.whileInView}
      transition={fadeUpTransition}
      viewport={fadeUpViewport}
    >
      {children}
    </motion.div>
  );
}
