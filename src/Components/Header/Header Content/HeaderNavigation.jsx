// Import React Hooks
import { useContext } from "react";

// Import Translation
import { useTranslation } from "react-i18next";

// Import Dark Mode Context
import ContextDarkMode from "../../../context/ContextDarkMode";

// Import Header Links Data
import { headerNavigationLinks } from "../../../Data/Header Component/headerNavigation-Links";

// Import Material UI Components
import { Button } from "@mui/material";

// Import Motion
import { motion } from "motion/react";

export default function HeaderNavigation() {
  // Get Dark Mode Context
  const { darkMode } = useContext(ContextDarkMode);

  // Get Translation
  const { t } = useTranslation();

  // Header Navigation Styles
  const headerNavigationStyles = {
    container: (darkMode) => `
      Links1
      hidden
      lg:flex
      items-center
      justify-around
      xl:gap-6
      gap-4
      rounded-[10px]
      shadow-2xl
      bg-transparent
      ${darkMode ? "shadow-red-600/40" : "shadow-red-700/25"}
    `,

    buttonVariant: (darkMode) => (darkMode ? "contained" : "outlined"),
  };

  // Header Navigation Motion Variants
  const headerNavigationVariants = {
    container: {
      hidden: {
        opacity: 0,
        y: -10,
        scale: 0.9,
      },

      visible: {
        opacity: 10,
        y: 0,
        scale: 1,

        transition: {
          duration: 1,
          ease: "easeOut",
          staggerChildren: 0.2,
          delayChildren: 0.15,
        },
      },
    },

    link: {
      hidden: {
        opacity: 0,
        y: -15,
      },

      visible: {
        opacity: 10,
        y: 0,

        transition: {
          duration: 0.5,
          ease: "easeOut",
        },
      },
    },
  };

  return (
    <motion.main
      className={headerNavigationStyles.container(darkMode)}
      variants={headerNavigationVariants.container}
      initial="hidden"
      animate="visible"
    >
      {/* Header Links */}
      {headerNavigationLinks.map((itemLink, index) => (
        <motion.a
          href={itemLink.href}
          key={index}
          variants={headerNavigationVariants.link}
          whileHover={{
            y: -5,
            scale: 1.05,
            transition: {
              duration: 0.6,
              ease: "easeOut",
            },
          }}
          whileTap={{
            scale: 0.95,
          }}
        >
          {/* Header Link Button */}
          <Button
            variant={headerNavigationStyles.buttonVariant(darkMode)}
            color="error"
            id="button"
          >
            {t(itemLink.label.toLowerCase())}
          </Button>
        </motion.a>
      ))}
    </motion.main>
  );
}
