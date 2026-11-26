// Import React Hooks
import { useContext } from "react";

// Import Translation
import { useTranslation } from "react-i18next";

// Import Dark Mode Context
import DarkMode from "../../../../context/ContextDarkMode";

// Import Main Skills Data
import { mainSkillsBasic } from "../../../../Data/Skills Component/mainSkillsBasic";

// Import Libraries
import CountUp from "react-countup";
import { motion } from "framer-motion";

// Import Icons
// import { Atom, Braces, Code2, Palette, PlugZap, Database } from "lucide-react";
import {
  Atom,
  Braces,
  Code2,
  Palette,
  PlugZap,
  Database,
  PanelsTopLeft,
  FileCode2,
  Server,
} from "lucide-react";

// Import UI Components
import FadeUpMotion from "../../../../UI/FadeUpMotion";

// Motion Variants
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
      duration: 1.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function MainSkills({ InView }) {
  // Get Dark Mode Context
  const { darkMode } = useContext(DarkMode);

  // Get Translation
  const { t } = useTranslation();

  // Main Skills Styles
  const mainSkillsStyles = {
    section: `
      grid
      grid-cols-1
      sm:grid-cols-2
      xl:grid-cols-3
      gap-x-5
      gap-y-15
      xl:gap-x-7
      w-full
    `,

    card: `
      group
      relative
      h-full
      w-full
      rounded-4xl
      border-2
      p-5
      md:p-6
      shadow-lg
      hover:shadow-2xl
      transition-all
      duration-1000
      hover:-translate-y-4
    `,

    hoverGradient: `
      pointer-events-none
      absolute
      inset-0
      rounded-2xl
      bg-gradient-to-br
      opacity-0
      transition-opacity
      duration-1000
      group-hover:opacity-5
    `,

    cardContent: `
      relative
      z-10
      flex
      h-full
      flex-col
    `,

    cardHeader: `
      mb-6
      flex
      items-center
      justify-between
    `,

    iconContainer: `
      rounded-2xl
      bg-gradient-to-br
      bg-opacity-10
      p-4
    `,

    skillLevel: `
      text-right
    `,

    percentage: `
      text-3xl
      font-bold
      font-Lobster
      gradient-text
      text-red-400
    `,

    proficiency: `
      mt-0.5
      text-lg
      capitalize
      text-muted-foreground
      underline
      underline-offset-5
      font-Lobster
    `,

    title: `
      mb-3
      text-3xl
      font-bold
      capitalize
      text-foreground
      ${darkMode ? "text-red-900" : "text-blue-200"}
    `,

    description: `
      mb-6
      flex-1
      capitalize
      ${darkMode ? "text-red-950/60" : "text-blue-100/60"}
    `,

    progressContainer: `
      relative
      h-2.5
      overflow-hidden
      rounded-full
      bg-red-400/50
    `,

    progress: `
      absolute
      inset-y-0
      left-0
      rounded-full
      bg-gradient-to-r
      transition-all
      duration-1000
    `,
  };

  return (
    <motion.section
      variants={cardsContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.15,
      }}
      className={mainSkillsStyles.section}
    >
      {mainSkillsBasic.map((skill) => {
        // Get Skill Icon

        const SkillIcon =
          skill.title === "React.JSX | TSX"
            ? Atom
            : skill.title === "JavaScript"
              ? Braces
              : skill.title === "TypeScript"
                ? FileCode2
                : skill.title === "HTML5 & CSS3"
                  ? Code2
                  : skill.title === "Tailwind CSS"
                    ? Palette
                    : skill.title === "Bootstrap"
                      ? PanelsTopLeft
                      : skill.title === "APIS Integration"
                        ? PlugZap
                        : skill.title === "Strapi Back-End"
                          ? Database
                          : skill.title === "Nest.JS"
                            ? Server
                            : null;

        return (
          <FadeUpMotion
            key={skill.id}
            delay={0.25}
            duration={0.9}
            y={70}
            className="w-full"
          >
            <motion.div
              variants={cardVariants}
              whileTap={{
                scale: 0.98,
              }}
              className={`
                ${mainSkillsStyles.card}
                ${darkMode ? skill.styleCard.light : skill.styleCard.dark}
              `}
              style={{
                animationDelay: `${skill.id * 0.1}s`,
              }}
            >
              {/* Hover Gradient */}
              <div
                className={`${mainSkillsStyles.hoverGradient}   ${skill.color}`}
              />

              {/* //////////////////////////////////////////////////////////////////////////////////////////////////////// */}
              {/* //////////////////////////////////////////////////////////////////////////////////////////////////////// */}
              {/* //////////////////////////////////////////////////////////////////////////////////////////////////////// */}

              {/* Card Content */}
              <div className={mainSkillsStyles.cardContent}>
                {/* Card Header */}
                <div className={mainSkillsStyles.cardHeader}>
                  {/* Skill Icon */}
                  <div
                    className={`
                      ${mainSkillsStyles.iconContainer}
                      ${skill.color}
                    `}
                  >
                    {SkillIcon && <SkillIcon className="h-8 w-8 text-white" />}
                  </div>

                  {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
                  {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

                  {/* Skill Level */}
                  <div className={mainSkillsStyles.skillLevel}>
                    <span className={mainSkillsStyles.percentage}>
                      {InView && (
                        <span>
                          <CountUp end={skill.level} duration={15} />%
                        </span>
                      )}
                    </span>

                    {/* Proficiency */}
                    <p
                      style={{ letterSpacing: "1.5px" }}
                      className={`
                        ${mainSkillsStyles.proficiency}
                        ${darkMode ? "text-red-950" : "text-blue-100"}
                      `}
                    >
                      {t("proficiency")}
                    </p>
                  </div>
                </div>

                {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
                {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
                {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

                {/* Skill Title */}
                <h1
                  className={`
                    ${mainSkillsStyles.title}                  `}
                >
                  {t(skill.title.toLowerCase())}
                </h1>

                {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
                {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
                {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

                {/* Skill Description */}
                <p
                  className={`
                    ${mainSkillsStyles.description}
                  `}
                >
                  {t(skill.description.toLowerCase())}.
                </p>

                {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
                {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
                {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

                {/* Progress Bar */}
                <div className={mainSkillsStyles.progressContainer}>
                  <div
                    className={`
                      ${mainSkillsStyles.progress}
                      ${skill.color}
                    `}
                    style={{
                      width: `${skill.level}%`,
                    }}
                  />
                </div>
              </div>
            </motion.div>
          </FadeUpMotion>
        );
      })}
    </motion.section>
  );
}
