// Import Styles
import "../../styles/heroSection.css";

// Import React Hooks
import { useContext } from "react";

// Import Translation
import { useTranslation } from "react-i18next";

// Import UI Components
import HeroSectionLeft from "./Main Section Left/HeroSectionLeft";
import HeroSectionRight from "./Main Section Right/HeroSectionRight";

// Import Context
import ContextDarkMode from "../../context/ContextDarkMode";

// Import Motion
import { motion } from "framer-motion";

// Motion Variants
const heroSectionVariants = {
  container: {
    hidden: {
      opacity: 0,
    },

    visible: {
      opacity: 1,

      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  },

  section: {
    hidden: {
      opacity: 0,
    },

    visible: {
      opacity: 1,

      transition: {
        staggerChildren: 0.12,
      },
    },
  },

  left: {
    hidden: {
      opacity: 0,
      x: -56.6,
    },

    visible: {
      opacity: 1,
      x: 0,

      transition: {
        duration: 2.5,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  },

  right: {
    hidden: {
      opacity: 0,
      x: 35,
    },

    visible: {
      opacity: 1,
      x: 0,

      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  },
};

// Component
export default function HeroSection() {
  // Hooks
  const { i18n } = useTranslation();

  // Dark Mode
  const { darkMode } = useContext(ContextDarkMode);

  // Styles
  const heroSectionStyles = {
    container: "flex flex-col gap-50",

    section: `
      flex flex-col items-center justify-between
      gap-y-15
      mx-5 md:mx-0
      md:flex-row md:mt-15
      ${darkMode ? "text-red-950" : "text-blue-100"}
      ${i18n.language === "ar" ? "md:pr-15" : ""}
    `,

    left: `
      mt-20
      w-full
      self-start
      sm:w-full
      md:ml-15 md:w-[80%]
      lg:w-[60%]
      xl:w-[55%]
    `,
  };

  return (
    <motion.div
      className={heroSectionStyles.container}
      variants={heroSectionVariants.container}
      initial="hidden"
      animate="visible"
    >
      <motion.section
        className={heroSectionStyles.section}
        variants={heroSectionVariants.section}
      >
        {/* Hero Section Left ==> OK */}
        <motion.div
          className={heroSectionStyles.left}
          variants={heroSectionVariants.left}
        >
          <HeroSectionLeft />
        </motion.div>

        {/* /////////////////////////////////////////////////////////////////////////// */}
        {/* /////////////////////////////////////////////////////////////////////////// */}

        {/* Hero Section Right ==> OK */}
        <motion.div variants={heroSectionVariants.right}>
          <HeroSectionRight />
        </motion.div>
      </motion.section>
    </motion.div>
  );
}
