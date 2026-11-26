// Import React Hooks
import { useContext } from "react";

// Import Translation
import { useTranslation } from "react-i18next";

// Import Dark Mode Context
import DarkMode from "../../../../context/ContextDarkMode";

// Import Main Tools Data
import { mainToolsBasic } from "../../../../Data/Skills Component/mainToolsBasic";

// Import Libraries
import { motion } from "framer-motion";

// Import Icons
import { Code2, GitBranch, Package, Palette, Zap } from "lucide-react";

// Import UI Components
import FadeUpMotion from "../../../../UI/FadeUpMotion";

// Motion Variants
const toolsContainerVariants = {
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

const toolCardVariants = {
  hidden: {
    opacity: 0,
    y: 50,
    scale: 0.5,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function DevelopmentTools() {
  // Get Dark Mode Context
  const { darkMode } = useContext(DarkMode);

  // Get Translation
  const { t } = useTranslation();

  // Development Tools Styles
  const developmentToolsStyles = {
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

    grid: `
      ToolsGrid
      grid
      grid-cols-2
      md:grid-cols-3
      lg:grid-cols-4
      xl:grid-cols-5
      gap-5
      sm:gap-6
      gap-y-8
      w-full
      max-w-5xl
      mx-auto
      min-w-0
    `,

    card: `
      group
      flex
      flex-col
      items-center
      justify-center
      w-full
      min-w-0
      p-4
      sm:p-5
      md:p-6
      rounded-3xl
      glass-card
      border-2
      shadow-xl
      transition-all
      duration-1000
      ${
        darkMode
          ? `
            text-red-900
            bg-red-700/5
            border-red-400/50
            hover:border-red-500/60
            shadow-red-400/10
            hover:shadow-red-700/15
          `
          : `
            bg-red-400/6
            hover:bg-red-400/10
            border-red-400/15
            shadow-red-400/9
            hover:border-red-500/20
            hover:shadow-orange-700/20
            text-orange-100
          `
      }
    `,

    iconContainer: `
      mb-5
      p-3
      rounded-xl
      text-red-500
      group-hover:text-orange-100
      bg-red-500/10
      group-hover:bg-red-500
      transition-all
      duration-1000
    `,

    icon: `
      w-7
      h-7
    `,

    toolName: `
      text-foreground
      font-bold
      text-center
      mb-1
      break-words
      text-lg
      `,

    category: `
      font-Lobster
      text-sm
      text-muted-foreground
      text-center
            ${darkMode ? "text-red-950/70" : "text-orange-100/60"}
    `,
  };

  // Get Tool Icon
  const getToolIcon = (name) =>
    name === "VS Code"
      ? Code2
      : name === "Git & GitHub"
        ? GitBranch
        : name === "Vite"
          ? Zap
          : name === "Figma"
            ? Palette
            : name === "npm"
              ? Package
              : null;

  return (
    <div className={developmentToolsStyles.container}>
      {/* Section Header */}
      <div className={developmentToolsStyles.header}>
        {/* Title */}
        <FadeUpMotion delay={0.15} duration={0.8} y={40}>
          <h3
            style={{ letterSpacing: "4px", wordSpacing: "10px" }}
            className={developmentToolsStyles.title}
          >
            {t("development tools")}
          </h3>
        </FadeUpMotion>

        {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
        {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

        {/* Description */}
        <FadeUpMotion delay={0.15} duration={1} y={50}>
          <p className={developmentToolsStyles.description}>
            {t(
              "tools and technologies i use to build, manage, and deliver modern web site",
            )}
          </p>
        </FadeUpMotion>
      </div>

      {/* /////////////////////////////////////////////////////////////////////////////////////// */}
      {/* /////////////////////////////////////////////////////////////////////////////////////// */}
      {/* /////////////////////////////////////////////////////////////////////////////////////// */}

      {/* Tools Grid */}
      <motion.div
        variants={toolsContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: true,
          amount: 0.15,
        }}
        className={developmentToolsStyles.grid}
      >
        {mainToolsBasic.map((tool) => {
          // Get Tool Icon
          const ToolIcon = getToolIcon(tool.name);

          return (
            <FadeUpMotion
              key={tool.id}
              delay={0.2}
              duration={0.8}
              y={50}
              className="w-full"
            >
              <motion.div
                variants={toolCardVariants}
                whileHover={{
                  y: -9,
                }}
                whileTap={{
                  scale: 0.98,
                }}
                className={developmentToolsStyles.card}
              >
                {/* Tool Icon */}
                <div className={developmentToolsStyles.iconContainer}>
                  {ToolIcon && (
                    <ToolIcon className={developmentToolsStyles.icon} />
                  )}
                </div>

                {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
                {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

                {/* Tool Name */}
                <span className={developmentToolsStyles.toolName}>
                  {t(tool.name.toLowerCase())}
                </span>

                {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
                {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

                {/* Tool Category */}
                <span
                  style={{ letterSpacing: "1px" }}
                  className={developmentToolsStyles.category}
                >
                  {t(tool.category.toLowerCase())}
                </span>
              </motion.div>
            </FadeUpMotion>
          );
        })}
      </motion.div>
    </div>
  );
}
