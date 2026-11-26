// Import React Hooks
import { useContext } from "react";

// Import Motion
import { motion } from "motion/react";

// Import Context
import DarkMode from "../../context/ContextDarkMode";

// Import Translation
import { useTranslation } from "react-i18next";

// Import Services Data
import { services } from "../../Data/Footer Component/servicesMe";

export default function ServicesMe() {
  // Dark Mode
  const { darkMode } = useContext(DarkMode);

  // Translation
  const { t } = useTranslation();

  // Services Me Styles
  const servicesMeStyles = {
    container: `capitalize`,

    title: `
      mb-4
      flex
      gap-3
      items-center
      justify-center
      font-bold
      font-Jost
      uppercase
      md:justify-start
      text-2xl
      ${darkMode ? "text-red-800" : "text-[#ef5979]"}
    `,

    item: `mb-2`,
  };

  return (
    <motion.div
      initial={{
        opacity: 0,
        x: 45,
      }}
      animate={{
        opacity: 1,
        x: 0,
      }}
      transition={{
        duration: 1.3,
        delay: 0.2,
        ease: "easeOut",
      }}
      className={servicesMeStyles.container}
    >
      {/* Section Title => OK */}
      <h3 className={servicesMeStyles.title}>{t("Services".toLowerCase())}</h3>

      {/* ///////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////// */}

      {/* Services List => OK */}
      {services.map((service, index) => (
        <motion.p
          key={service}
          className={index === services.length - 1 ? "" : servicesMeStyles.item}
          initial={{
            opacity: 0,
            y: 15,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.7,
            delay: 0.45 + index * 0.12,
            ease: "easeOut",
          }}
        >
          <a>{t(service.toLowerCase())}</a>
        </motion.p>
      ))}
    </motion.div>
  );
}
