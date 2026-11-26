// Import React Hooks
import { useContext } from "react";

// Import Translation
import { useTranslation } from "react-i18next";

// Import Dark Mode Context
import Mohamed from "../context/ContextDarkMode";

// Import Motion
import { motion } from "framer-motion";

// Import Icons
import {
  UserRound,
  BriefcaseBusiness,
  Sparkles,
  Layers3,
  MessageCircle,
} from "lucide-react";

// Import UI Components
import FadeUpMotion from "./FadeUpMotion";

// Section Header Variants
const sectionHeaderVariants = {
  content: {
    hidden: {
      opacity: 0,
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.18,
        delayChildren: 0.05,
      },
    },
  },
  title: {
    hidden: {
      opacity: 0,
      y: 35,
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
  },
  description: {
    hidden: {
      opacity: 0,
      y: 25,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  },
  highlight: {
    hidden: {
      opacity: 0,
      x: -15,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 1,
        ease: "easeOut",
      },
    },
  },
};

export default function SectionHeader_PortfolioContent({
  Badge = "",
  Title = {},
  Description = "",
}) {
  // Get Dark Mode Context
  const { darkMode } = useContext(Mohamed);

  // Get Translation
  const { t } = useTranslation();

  // Section Header Styles
  const sectionHeaderStyles = {
    section: "",

    content: "text-center",

    badge: `
      inline-flex
      items-center
      gap-2
      px-5
      py-2.5
      rounded-full
      bg-red-400/10
      border-2
      border-red-500/15
      mb-6
      font-Lobster
      text-2xl
      capitalize
      text-red-500
    `,

    badgeIcon: `w-6 h-6 font-bold text-red-500`,

    badgeSmallIcon: `w-6 h-6 font-bold text-red-500`,

    title: `
      mb-4
      md:text-6xl
      sm:text-5xl
      text-4xl
      font-extrabold
      capitalize
      text-shadow-lg
      ${
        darkMode
          ? "text-red-950/85 text-shadow-gray-400/50"
          : "text-blue-200 text-shadow-white/15"
      }
    `,

    highlight: `
      duration-1500
      ${darkMode ? "text-red-800/95" : "text-[#d43c5d]"}
    `,

    description: `
      mx-auto
      max-w-2xl
      md:text-xl
      sm:text-lg
      text-[18px]
      font-sans
      text-shadow-xs
      text-shadow-red-200/50
      ${darkMode ? "text-red-950/65" : "text-blue-100/65"}
    `,
  };

  return (
    <motion.section
      id={Badge}
      variants={sectionHeaderVariants.content}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.25,
      }}
    >
      <div className={sectionHeaderStyles.section}>
        <motion.div className={sectionHeaderStyles.content}>
          {/* Badge */}
          <FadeUpMotion>
            <div className={sectionHeaderStyles.badge}>
              {Badge === "about me" ? (
                <UserRound className={sectionHeaderStyles.badgeIcon} />
              ) : Badge === "services" ? (
                <BriefcaseBusiness
                  className={sectionHeaderStyles.badgeSmallIcon}
                />
              ) : Badge === "skills" ? (
                <Sparkles className={sectionHeaderStyles.badgeSmallIcon} />
              ) : Badge === "featured work" ? (
                <Layers3 className={sectionHeaderStyles.badgeSmallIcon} />
              ) : Badge === "communication" ? (
                <MessageCircle className={sectionHeaderStyles.badgeSmallIcon} />
              ) : Badge === "certifications" ? (
                <Sparkles className={sectionHeaderStyles.badgeSmallIcon} />
              ) : null}

              {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
              {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

              <span>{t(Badge.toLowerCase())}</span>
            </div>
          </FadeUpMotion>

          {/* ////////////////////////////////////////////////////////////////////////// */}
          {/* ////////////////////////////////////////////////////////////////////////// */}
          {/* ////////////////////////////////////////////////////////////////////////// */}

          {/* Title */}
          <FadeUpMotion>
            <motion.header
              className={sectionHeaderStyles.title}
              variants={sectionHeaderVariants.title}
            >
              <h1>
                {t(Title.title1.toLowerCase())}

                {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
                {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

                <motion.span
                  className={sectionHeaderStyles.highlight}
                  variants={sectionHeaderVariants.highlight}
                >
                  {" "}
                  {t(Title.title2.toLowerCase())}
                </motion.span>
              </h1>
            </motion.header>
          </FadeUpMotion>

          {/* ////////////////////////////////////////////////////////////////////////// */}
          {/* ////////////////////////////////////////////////////////////////////////// */}
          {/* ////////////////////////////////////////////////////////////////////////// */}

          {/* Description */}
          <FadeUpMotion>
            <motion.p
              className={sectionHeaderStyles.description}
              variants={sectionHeaderVariants.description}
            >
              {t(Description.toLowerCase())}
            </motion.p>
          </FadeUpMotion>
        </motion.div>
      </div>
    </motion.section>
  );
}
