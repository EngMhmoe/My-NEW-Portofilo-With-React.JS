// Import React Hooks
import { useContext, useEffect } from "react";

// Import Context
import ContextDarkMode from "../context/ContextDarkMode";

// Import Material UI Components
import { Button } from "@mui/material";

// Import Material UI Icons
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";

// Import Motion
import { AnimatePresence, motion } from "motion/react";

// Motion Components
const MotionButton = motion.create(Button);

// Motion Variants
const iconVariants = {
  initial: {
    opacity: 0,
    scale: 0,
    rotate: -180,
  },

  animate: {
    opacity: 1,
    scale: 1,
    rotate: 0,

    transition: {
      type: "spring",
      stiffness: 200,
      damping: 18,
    },
  },

  exit: {
    opacity: 0,
    scale: 0,
    rotate: 180,

    transition: {
      duration: 0.4,
      ease: "easeInOut",
    },
  },
};

export default function IconDarkMode() {
  // Dark Mode
  const { darkMode, setDarkMode } = useContext(ContextDarkMode);

  // Click Handler
  function handleToggleDarkMode() {
    setDarkMode((prev) => {
      const newDarkMode = !prev;

      localStorage.setItem("darkMode", String(newDarkMode));

      return newDarkMode;
    });
  }

  // Get Dark Mode From Local Storage
  useEffect(() => {
    const storage = localStorage.getItem("darkMode");

    if (storage !== null) {
      setDarkMode(storage === "true");
    }
  }, [setDarkMode]);

  // Styles
  const iconDarkModeStyles = {
    container: "Dark-Mode dark",

    button: {
      borderRadius: "50%",
    },

    darkModeIcon: {
      fontSize: "45px",
    },

    lightModeIcon: {
      fontSize: "40px",
      color: "#ffc800",
    },
  };

  return (
    <MotionButton
      className={iconDarkModeStyles.container}
      variant="text"
      type="button"
      aria-label={darkMode ? "Switch to dark mode" : "Switch to light mode"}
      onClick={handleToggleDarkMode}
      style={iconDarkModeStyles.button}
      whileHover={{
        scale: 1.08,
      }}
      whileTap={{
        scale: 0.95,
      }}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 15,
      }}
    >
      <AnimatePresence mode="wait">
        {darkMode ? (
          <motion.div
            key="dark"
            variants={iconVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <DarkModeIcon
              style={iconDarkModeStyles.darkModeIcon}
              color="error"
            />
          </motion.div>
        ) : (
          <motion.div
            key="light"
            variants={iconVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <LightModeIcon style={iconDarkModeStyles.lightModeIcon} />
          </motion.div>
        )}
      </AnimatePresence>
    </MotionButton>
  );
}
