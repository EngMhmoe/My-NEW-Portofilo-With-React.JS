// Import React Hooks
import { useContext } from "react";

// Import Motion
import { motion } from "motion/react";

// Import Context
import DarkMode from "../../context/ContextDarkMode";

// Import Translation
import { useTranslation } from "react-i18next";

// Import Icons
import { Heart } from "lucide-react";

export default function BottomHeaderFooter() {
  // Dark Mode
  const { darkMode } = useContext(DarkMode);

  // Translation
  const { t } = useTranslation();

  // Bottom Header Footer Styles
  const bottomHeaderFooterStyles = {
    container: `
      capitalize
      py-7
      border-t
      border-red-400/20
      flex
      justify-center
      items-center
    `,

    content: `
      container
      px-6
    `,

    bottomContent: `
      flex
      flex-col
      md:flex-row
      items-center
      justify-between
      gap-4
    `,

    logo: `
      text-xl
      font-bold
      font-Lobster
      ${darkMode ? "text-red-800" : "text-[#ef5979]"}
    `,

    logoName: `
      text-foreground
    `,

    logoGradient: `
      gradient-text
    `,

    copyright: `
      text-muted-foreground
      flex
      items-center
      gap-1
      ${darkMode ? "text-red-800" : "text-orange-100"}
    `,

    heart: `
      w-5
      h-5
      text-primary
      fill-red-500
    `,

    year: `
      text-muted-foreground
      font-Lobster
    `,

    yearIcon: `
      text-xl
      font-bold
      ${darkMode ? "text-red-800" : "text-[#ef5979]"}
    `,
  };

  return (
    <div className={bottomHeaderFooterStyles.container}>
      <div className={bottomHeaderFooterStyles.content}>
        {/* Bottom Content => OK */}
        <motion.div
          className={bottomHeaderFooterStyles.bottomContent}
          initial={{
            opacity: 0,
            y: 35,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1.4,
            delay: 0.5,
            ease: "easeOut",
          }}
        >
          {/* Logo => OK */}
          <a href="#" className={bottomHeaderFooterStyles.logo}>
            <span className={bottomHeaderFooterStyles.logoGradient}>&lt;</span>

            <span
              style={{ letterSpacing: "2.5px" }}
              className={bottomHeaderFooterStyles.logoName}
            >
              {" "}
              {t("Mohamed".toLowerCase())}{" "}
            </span>

            <span className={bottomHeaderFooterStyles.logoGradient}>/&gt;</span>
          </a>

          {/* ///////////////////////////////////////////////////////////////////////// */}
          {/* ///////////////////////////////////////////////////////////////////////// */}

          {/* Copyright Message => OK */}
          <p className={bottomHeaderFooterStyles.copyright}>
            {t("Built with")}{" "}
            <Heart className={bottomHeaderFooterStyles.heart} />{" "}
            {t("using React")} & {t("Tailwind")}
          </p>

          {/* ///////////////////////////////////////////////////////////////////////// */}
          {/* ///////////////////////////////////////////////////////////////////////// */}

          {/* Copyright Year => OK */}
          <p dir="ltr" className={bottomHeaderFooterStyles.year}>
            <span className={bottomHeaderFooterStyles.yearIcon}>©</span>{" "}
            {t(new Date().getFullYear())}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
