// Import React Hooks
import { useContext } from "react";

// Import Custom Hooks
import useSelectedLang from "../Hook/useSelectedLang";

// Import Context
import ContextDarkMode from "../context/ContextDarkMode";

// Import Motion
import { motion } from "framer-motion";

export default function SelectedLanguage() {
  // Hooks
  const { changeLanguage, selectedLang, t } = useSelectedLang();

  // Dark Mode
  const { darkMode } = useContext(ContextDarkMode);

  // Change Language Handler
  function handleLanguageChange(event) {
    changeLanguage(event.target.value);
  }

  // Styles
  const selectedLangStyles = {
    select: `
      select
      h-11
      min-w-[90px]
      px-4
      cursor-pointer
      capitalize
      rounded-xl
      border
      border-red-500
      font-bold
      text-xl
      lg:text-base
      outline-none
      backdrop-blur-xl
      transition-all
      duration-1000
      shadow-lg
      shadow-red-600/35
      hover:shadow-xl
      hover:shadow-red-600/45
      focus:ring-2
      focus:ring-red-500/30
      ${
        darkMode
          ? "text-[#fff] bg-red-900 hover:border-red-600"
          : "text-[#fff] bg-red-800 hover:border-red-600"
      }
    `,

    option: `
      font-semibold
    `,
  };

  // Motion Variants
  const selectedLangVariants = {
    hidden: {
      opacity: 0,
      y: -25,
      scale: 0.95,
    },

    visible: {
      opacity: 1,
      y: 0,
      scale: 1,

      transition: {
        type: "spring",
        stiffness: 80,
        damping: 18,
      },
    },
  };

  return (
    <motion.select
      value={selectedLang}
      onChange={handleLanguageChange}
      className={selectedLangStyles.select}
      variants={selectedLangVariants}
      initial="hidden"
      animate="visible"
      whileFocus={{
        scale: 1.03,
        transition: {
          type: "spring",
          stiffness: 300,
          damping: 15,
        },
      }}
      whileHover={{
        y: -2,
        scale: 1.02,
        transition: {
          type: "spring",
          stiffness: 400,
          damping: 15,
        },
      }}
      whileTap={{
        scale: 0.97,
      }}
    >
      {/* Disabled Language Option */}
      <option disabled>{t("english (us)")}</option>

      {/* //////////////////////////////////////////////////////////////////////////////// */}
      {/* //////////////////////////////////////////////////////////////////////////////// */}

      {/* English Language Option */}
      <option value="en" className={selectedLangStyles.option}>
        {t("english")}
      </option>

      {/* //////////////////////////////////////////////////////////////////////////////// */}
      {/* //////////////////////////////////////////////////////////////////////////////// */}

      {/* Arabic Language Option */}
      <option value="ar" className={selectedLangStyles.option}>
        {t("arabic")}
      </option>
    </motion.select>
  );
}
