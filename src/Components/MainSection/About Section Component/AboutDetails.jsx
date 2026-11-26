// Import React Hooks
import { useContext } from "react";

// Import Translation
import { useTranslation } from "react-i18next";

// Import Dark Mode Context
import DarkMode from "../../../context/ContextDarkMode";

// Import Icons
import { User, GraduationCap, Briefcase, Heart } from "lucide-react";

// Import About Items Data
import { aboutDetailsItems } from "../../../Data/About Component/aboutDetailsItems";

// Import Motion
import { motion } from "framer-motion";

// Import UI Components
import FadeUpMotion from "../../../UI/FadeUpMotion";

// About Item Icons
const aboutItemIcons = {
  User,
  GraduationCap,
  Briefcase,
  Heart,
};

// About Cards Motion Variants
const cardsContainerVariants = {
  hidden: {
    opacity: 1,
  },

  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

// About Card Motion Variants
const cardVariants = {
  hidden: {
    opacity: 0,
    y: 70,
    scale: 0.96,
  },

  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function AboutDetails() {
  // Get Dark Mode Context
  const { darkMode } = useContext(DarkMode);

  // Get Translation
  const { t } = useTranslation();

  // About Details Styles
  const aboutDetailsStyles = {
    container: `
      mx-auto
      grid
      max-w-5xl
      grid-cols-1
      gap-10
      md:grid-cols-2
    `,

    card: `
      group
      h-full
      rounded-3xl
      border-2
      p-5
      shadow-2xl
      transition-transform
      duration-1500
      hover:scale-105
      ${
        darkMode
          ? "border-red-400/30 bg-blue-100/20 shadow-red-300/15 hover:border-red-400/60 hover:shadow-red-700/20"
          : "border-red-400/25 bg-red-500/6 shadow-red-700/20 hover:border-red-400/40 hover:shadow-red-700/30"
      }
    `,

    cardContent: `
      aboutItem
      flex
      sm:flex-row
      items-start
      gap-4
    `,

    iconContainer: `
      sm:rounded-full
      rounded-2xl
      border
      border-red-500/10
      group-hover:bg-red-400/15
      bg-red-800
      shadow-2xl
      shadow-red-500/50
      duration-1000
      sm:p-3
      p-3
    `,

    icon: `
      sm:h-7
      sm:w-7
      h-7
      w-7
      duration-1000
      group-hover:text-red-500
      text-blue-50
    `,

    content: "flex-1 text-start",

    title: `
      mb-2
      lg:text-3xl
      md:text-3xl
      text-4xl
      font-semibold
      capitalize
      duration-1000
      ${
        darkMode
          ? "text-red-900 group-hover:text-red-700/95"
          : "text-blue-200 group-hover:text-[#d43c5d]"
      }
    `,

    description: `
      capitalize
      sm:text-md
      md:text-sm
      xl:text-md
      ${darkMode ? "text-red-950/60" : "text-blue-100/70"}
    `,

    personalInfoContainer: `
      mx-auto
      mt-25
      max-w-2xl
      text-center
      xl:max-w-3xl
    `,

    personalInfoCard: "glass-card",

    personalInfo: `
      glass-card
      rounded-4xl
      border-2
      p-5
      text-muted-foreground
      shadow-lg
      duration-1000
      lg:text-lg
      leading-relaxed
      font-Lobster
      ${
        darkMode
          ? "border-y-red-400 border-x-blue-100 bg-red-400/10 text-red-950 shadow-orange-500/35"
          : "border-y-red-700 border-x-orange-200 bg-[#251111a0] text-orange-50 shadow-orange-500/35"
      }
    `,

    name: `
      font-bold
      capitalize
      ${darkMode ? "text-red-800/95" : "text-[#d43c5d]"}
    `,
  };

  return (
    <div>
      {/* About Cards Items */}
      <motion.div
        className={`${aboutDetailsStyles.container} items-stretch`}
        variants={cardsContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: true,
          amount: 0.15,
        }}
      >
        {aboutDetailsItems.map((item) => {
          const Icon = aboutItemIcons[item.icon];

          return (
            <FadeUpMotion
              key={item.id ?? item.icon}
              delay={0.25}
              duration={0.9}
              y={70}
            >
              {/* About Item */}
              <motion.div
                className={aboutDetailsStyles.card}
                variants={cardVariants}
                whileHover={{
                  y: -5,
                  scale: 1.02,
                  transition: {
                    duration: 0.25,
                    ease: "easeOut",
                  },
                }}
                whileTap={{
                  scale: 0.98,
                }}
              >
                <div className={aboutDetailsStyles.cardContent}>
                  {/* Item Icon */}
                  <div className={aboutDetailsStyles.iconContainer}>
                    {Icon && <Icon className={aboutDetailsStyles.icon} />}
                  </div>

                  {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
                  {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

                  {/* Item Content */}
                  <div className={aboutDetailsStyles.content}>
                    {/* Item Title */}
                    <h3 className={aboutDetailsStyles.title}>
                      {t(item.title.toLowerCase())}
                    </h3>

                    {/* +++++++++++++++++++++++++++++++++++++++++++++ */}
                    {/* +++++++++++++++++++++++++++++++++++++++++++++ */}

                    {/* Item Description */}
                    <p className={aboutDetailsStyles.description}>
                      {t(item.description.toLowerCase())}.
                    </p>
                  </div>
                </div>
              </motion.div>
            </FadeUpMotion>
          );
        })}
      </motion.div>

      {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* Personal Information */}
      <FadeUpMotion delay={0.25} duration={0.9} y={70}>
        <div className={aboutDetailsStyles.personalInfoContainer}>
          <div className={aboutDetailsStyles.personalInfoCard}>
            {/* Personal Information Description */}
            <p
              style={{ wordSpacing: "2px", letterSpacing: "0.7px" }}
              className={aboutDetailsStyles.personalInfo}
            >
              {t("I'm")}{" "}
              <span className={aboutDetailsStyles.name}>
                {t("Mohammed Alwani".toLowerCase())}
              </span>
              ,{" "}
              {t(
                "A Front-End Developer specializing in React.JS & React.TS. I build modern, responsive, and high-performance web applications with a focus on clean code, user-friendly interfaces, and seamless user experiences. I use modern web technologies to turn ideas into practical and engaging digital solutions",
              ).trim()}
              .
            </p>
          </div>
        </div>
      </FadeUpMotion>
    </div>
  );
}
