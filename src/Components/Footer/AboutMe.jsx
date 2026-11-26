// Import React Hooks
import { useContext } from "react";

// Import Motion
import { motion } from "motion/react";

// Import Context
import DarkMode from "../../context/ContextDarkMode";

// Import Translation
import { useTranslation } from "react-i18next";

// Import UI Components
import GroupIcon from "@mui/icons-material/Group";

export default function AboutMe() {
  // Dark Mode
  const { darkMode } = useContext(DarkMode);

  // Translation
  const { t } = useTranslation();

  // About Me Styles
  const aboutMeStyles = {
    container: `
      flex
      flex-col
      justify-center
      items-center
      md:flex-col
      md:justify-start
      md:items-start
    `,

    title: `
      mb-4
      flex
      gap-3
      items-center
      md:justify-start
      justify-center
      font-bold
      font-Jost
      uppercase
    `,

    titleText: `
      text-2xl
      ${darkMode ? "text-red-800" : "text-[#f55578]"}
    `,

    description: `
      leading-[1.4]
      max-w-[400px]
      font-Lobster
    `,

    highlight: `
      ${darkMode ? "text-red-500" : "text-[#fd8ea6]"}
    `,
  };

  return (
    <motion.div
      className={aboutMeStyles.container}
      initial={{
        opacity: 0,
        x: -45,
      }}
      animate={{
        opacity: 1,
        x: 0,
      }}
      transition={{
        duration: 1.3,
        ease: "easeOut",
      }}
    >
      {/* Section Title => OK */}
      <h2 className={aboutMeStyles.title}>
        <span className="[&>svg]:h-4 [&>svg]:w-4">
          <GroupIcon />
        </span>

        {/* ///////////////////////////////////////////////////////////////////////// */}
        {/* ///////////////////////////////////////////////////////////////////////// */}

        <span className={aboutMeStyles.titleText}>{t("about me")}</span>
      </h2>

      {/* ///////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////// */}

      {/* Section Description => OK */}
      <p
        style={{ letterSpacing: "1.5px", wordSpacing: "1px" }}
        className={aboutMeStyles.description}
      >
        {t("I build modern web")}{" "}
        <span className={aboutMeStyles.highlight}>{t("experiences")}</span>{" "}
        {t("that are fast")},{" "}
        <span className={aboutMeStyles.highlight}>{t("responsive")}</span>,{" "}
        {t(
          "and user-friendly, with a strong focus on clean design and quality code",
        )}
        .
      </p>
    </motion.div>
  );
}
