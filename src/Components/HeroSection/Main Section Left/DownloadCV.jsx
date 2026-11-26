// Import Translation
import { useTranslation } from "react-i18next";

// Import Material UI Components
import { Button } from "@mui/material";

// Import Material UI Icons
import DownloadIcon from "@mui/icons-material/Download";

// Import Motion
import { motion } from "motion/react";

// Download CV Animation
const downloadCVVariants = {
  hidden: {
    opacity: 0,
    y: 55,
    scale: 0.97,
  },

  visible: {
    opacity: 1,
    y: 0,
    scale: 1,

    transition: {
      duration: 1.5,
      ease: "easeOut",
    },
  },
};

export default function DownloadCV() {
  // Get Translation
  const { t } = useTranslation();

  // Download CV Styles
  const downloadCVStyles = {
    container: "sm:m-0 m-auto",

    button: `
      group
      relative
      h-11
      overflow-hidden
      shadow-[0_0_35px_rgba(211,47,47,0.4)]
      transition-all
      duration-1000
      ease-out
      hover:shadow-[0_0_50px_rgba(211,47,47,0.6)]
      active:scale-95
    `,

    text: `
      relative
      z-1
      whitespace-nowrap
      pr-10
      text-xl
      font-bold
      text-blue-100
      transition-all
      duration-1000
      ease-out
      group-hover:-translate-x-3
      group-hover:opacity-0
    `,

    downloadArea: `
      absolute
      right-0
      top-0
      z-2
      flex
      h-full
      w-11
      items-center
      justify-center
      bg-red-800
      transition-all
      duration-1000
      ease-[cubic-bezier(0.4,0,0.2,1)]
      group-hover:w-full
    `,

    icon: `
      text-green-500
      transition-all
      duration-1000
      ease-out
      group-hover:translate-y-1
      group-hover:scale-125
    `,

    underline: `
      absolute
      bottom-[8px]
      h-[5px]
      w-0
      rounded-full
      bg-green-500
      transition-all
      duration-1000
      group-hover:w-5
    `,
  };

  return (
    <motion.a
      href="https://drive.google.com/file/d/1DDGqfKyJUjSzAWqzjWx-iHlp-syHasGH/view?usp=drivesdk"
      download
      target="_blank"
      rel="noopener noreferrer"
      className={downloadCVStyles.container}
      variants={downloadCVVariants}
      initial="hidden"
      animate="visible"
      whileHover={{
        y: -5,
        scale: 1.05,
        transition: {
          duration: 0.5,
          ease: "easeOut",
        },
      }}
      whileTap={{
        scale: 0.95,
      }}
    >
      <Button
        component="span"
        variant="contained"
        color="error"
        className={downloadCVStyles.button}
      >
        {/* Download Text */}
        <span className={downloadCVStyles.text}>{t("download cv")}</span>

        {/* Download Area */}
        <span className={downloadCVStyles.downloadArea}>
          {/* Download Icon */}
          <DownloadIcon className={downloadCVStyles.icon} />

          {/* Underline */}
          <span className={downloadCVStyles.underline} />
        </span>
      </Button>
    </motion.a>
  );
}
