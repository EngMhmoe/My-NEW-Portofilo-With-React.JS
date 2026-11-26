// Import React Hooks
import { useContext } from "react";

// Import Translation
import { useTranslation } from "react-i18next";

// Import Dark Mode Context
import ContextDarkMode from "../../../context/ContextDarkMode";

// Import Motion
import { motion } from "motion/react";

// Import UI Components
import TextType from "../../ReactBits/TextType";

export default function MyDetails({ name, Track, description_One }) {
  // Get Dark Mode Context
  const { darkMode } = useContext(ContextDarkMode);

  // Get Translation
  const { t } = useTranslation();

  // My Details Styles
  const myDetailsStyles = {
    container: "flex flex-col gap-4",

    title: `
      text-3xl
      sm:text-4xl
      md:text-[30px]
      lg:text-[35px]
      xl:text-5xl
      font-semibold
      font-Jost
      capitalize
      duration-1500
    `,

    trackTitle: `
      text-3xl
      sm:text-4xl
      md:text-[32px]
      lg:text-[35px]
      xl:text-5xl
      font-semibold
      font-Lobster
      duration-1500
    `,

    track: `
      description
      text-3xl
      sm:text-4xl
      md:text-[34px]
      lg:text-[36px]
      xl:text-[44px]
      font-semibold
      capitalize
      duration-1500
    `,

    description: `
      text-[16.5px]
      duration-1500
      sm:text-[16.5px]
      lg:text-[20px]
      ${darkMode ? "text-black/85" : "text-white/75"}
    `,
  };

  return (
    <div className={myDetailsStyles.container}>
      {/* Main Details */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 3.5,
          delay: 1,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {/* Name */}
        <h1 className={myDetailsStyles.title}>
          {t(`Hi, I'm ${name}`.toLowerCase())}
        </h1>

        {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
        {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

        {/* Track */}
        <div className="mt-1 flex items-end gap-2">
          {/* Track Title */}
          <h1 className={myDetailsStyles.trackTitle}>{t("I'm a")}</h1>

          {/* Animated Track */}
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className={myDetailsStyles.track}
          >
            {/* Text Type */}
            <TextType
              text={[t(Track.toLowerCase())]}
              loop={false}
              typingSpeed={100}
              pauseDuration={2000}
              DeletingSpeed={100}
              showCursor={true}
              cursorCharacter="_"
              CursorBlinkDuration={0.1}
            />
          </motion.h1>
        </div>
      </motion.div>

      {/* ///////////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////////// */}

      {/* Description */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 5,
          delay: 1.3,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={myDetailsStyles.description}
      >
        {t(description_One.toLowerCase())}.
      </motion.p>
    </div>
  );
}
