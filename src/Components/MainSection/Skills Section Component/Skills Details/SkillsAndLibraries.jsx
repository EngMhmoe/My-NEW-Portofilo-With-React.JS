// Import React Hooks
import { useContext } from "react";

// Import Translation
import { useTranslation } from "react-i18next";

// Import Dark Mode Context
import DarkMode from "../../../../context/ContextDarkMode";

// Import Technologies Data
import { technologies } from "../../../../Data/Skills Component/skillsAndLibrariesMe";

// Import Libraries
import { motion } from "framer-motion";

// Import UI Components
import FadeUpMotion from "../../../../UI/FadeUpMotion";

// Motion Variants
const categoriesContainerVariants = {
  hidden: {
    opacity: 1,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const categoryVariants = {
  hidden: {
    opacity: 0,
    y: 55,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const technologiesContainerVariants = {
  hidden: {
    opacity: 1,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.12,
    },
  },
};

const technologyVariants = {
  hidden: {
    opacity: 0,
    y: 18,
    scale: 0.94,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function SkillsAndLibraries() {
  // Get Dark Mode Context
  const { darkMode } = useContext(DarkMode);

  // Get Translation
  const { t } = useTranslation();

  // Skills And Libraries Styles
  const skillsAndLibrariesStyles = {
    container: `
      w-full
      max-w-6xl
      mx-auto
      text-center
      capitalize
    `,

    header: `
      mb-11
    `,

    title: `
      mb-3
      md:text-5xl
      sm:text-4xl
      text-3xl
      font-extrabold
      font-Lobster
      ${darkMode ? "text-red-700" : "text-red-400"}
    `,

    description: `
      mx-auto
      max-w-2xl
      text-base
      sm:text-lg
      text-shadow-xs
      text-shadow-red-200/50
      ${darkMode ? "text-red-950/80" : "text-blue-100/80"}
    `,

    categoriesWrapper: `
      mb-0
      w-full
    `,

    categoriesGrid: `
  grid
  grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))]
  gap-x-5
  gap-y-20
  w-full
  max-w-6xl
  mx-auto
`,

    category: `
      w-full
      min-w-0
      text-center
    `,

    categoryTitle: `
      mb-5
      text-xl
      sm:text-xl
      font-bold
      text-center
      font-Lobster
      ${darkMode ? "text-red-900" : "text-blue-100"}
    `,

    technologies: `
      flex
      flex-wrap
      justify-center
      items-center
      gap-x-2
      sm:gap-x-3
      gap-y-6
      w-full
    `,

    technology: `
      inline-flex
      items-center
      justify-center
      px-4
      py-2
      sm:px-5
      sm:py-2.5
      rounded-full
      font-medium
      text-center
      whitespace-normal
      break-words
      cursor-default
      transition-all
      duration-1000
      shadow
      border
      ${
        darkMode
          ? `
            bg-red-500/5
            text-red-900
            border-red-400/30
            shadow-red-600/40
            hover:border-red-500/50
            hover:bg-red-500/10
            hover:text-red-500
          `
          : `
          bg-red-400/10
          text-red-500
            border-red-400/15
            shadow-red-500/50
            hover:bg-red-600/15
            hover:border-red-500/70
          `
      }
    `,
  };

  return (
    <div className={skillsAndLibrariesStyles.container}>
      {/* Section Header */}
      <div className={skillsAndLibrariesStyles.header}>
        {/* Title */}
        <FadeUpMotion delay={0.15} duration={0.8} y={40}>
          <h3
            style={{ letterSpacing: "5px", wordSpacing: "1px" }}
            className={skillsAndLibrariesStyles.title}
          >
            {t("Tech Stack & Tools & Libraries".toLowerCase())}
          </h3>
        </FadeUpMotion>

        {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
        {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

        {/* Description */}
        <FadeUpMotion delay={0.15} duration={1} y={50}>
          <p className={skillsAndLibrariesStyles.description}>
            {t(
              "Technologies and libraries I use to build modern web site".toLowerCase(),
            )}
          </p>
        </FadeUpMotion>
      </div>

      {/* /////////////////////////////////////////////////////////////////////////////////////// */}
      {/* /////////////////////////////////////////////////////////////////////////////////////// */}
      {/* /////////////////////////////////////////////////////////////////////////////////////// */}

      {/* Categories */}
      <div className={skillsAndLibrariesStyles.categoriesWrapper}>
        <motion.div
          variants={categoriesContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
          className={skillsAndLibrariesStyles.categoriesGrid}
        >
          {technologies.map((category) => (
            <motion.section
              key={category.id}
              variants={categoryVariants}
              className={skillsAndLibrariesStyles.category}
            >
              {/* Category Title */}
              <h4
                style={{ letterSpacing: "2px", wordSpacing: "1px" }}
                className={skillsAndLibrariesStyles.categoryTitle}
              >
                {t(category.title.toLowerCase())}
              </h4>

              {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
              {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

              {/* Technologies */}
              <motion.div
                variants={technologiesContainerVariants}
                className={skillsAndLibrariesStyles.technologies}
              >
                {category.items.map((tech) => (
                  <motion.span
                    key={tech}
                    variants={technologyVariants}
                    whileHover={{
                      y: -4,
                      scale: 1.05,
                      transition: {
                        duration: 0.2,
                        ease: "easeOut",
                      },
                    }}
                    whileTap={{
                      scale: 0.96,
                    }}
                    className={skillsAndLibrariesStyles.technology}
                  >
                    {t(tech.toLowerCase())}
                  </motion.span>
                ))}
              </motion.div>
            </motion.section>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
