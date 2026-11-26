// Import React Hooks
import { useContext } from "react";

// Import Translation
import { useTranslation } from "react-i18next";

// Import Dark Mode Context
import ContextDarkMode from "../../../context/ContextDarkMode";

// Import Motion
import { motion } from "motion/react";

export default function Available({ Available }) {
  // Get Dark Mode Context
  const { darkMode } = useContext(ContextDarkMode);

  // Get Translation
  const { t } = useTranslation();

  // Available Styles
  const availableStyles = {
    container: `
      Available
      flex w-fit items-center gap-1.5
      rounded-4xl
      border-2 border-red-500/10
      px-5 p-1.5
      text-xl
      font-Lobster 
      shadow-lg capitalize
      ${
        darkMode
          ? "bg-red-500/20 text-red-500 shadow-red-500/30"
          : "bg-red-500/10 text-red-400 shadow-red-500/25"
      }
    `,

    status: "h-2.5 w-2.5 mr-1 rounded-full bg-green-500",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 1.5,
        delay: 0.7,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={availableStyles.container}
    >
      {/* Available Status */}
      <span className={availableStyles.status} />

      {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
      {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

      {/* Available Text */}
      <h1>{t(Available.toLowerCase())}</h1>
    </motion.div>
  );
}
