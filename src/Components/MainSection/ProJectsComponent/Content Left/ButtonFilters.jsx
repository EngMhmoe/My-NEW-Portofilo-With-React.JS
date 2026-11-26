// Import React Hooks
import { useContext, useState } from "react";

// Import Translation
import { useTranslation } from "react-i18next";

// Import Dark Mode Context
import DarkMode from "../../../../context/ContextDarkMode";

// Import Motion
import { motion } from "motion/react";

// Import Icons
import { ArrowUpRight } from "lucide-react";

// Import Hooks
import useProjects from "../../../../Hook/useProjects";

// Import Data
import { filterButtons } from "../../../../Data/Projects Component/filter_Buttons";

export default function ButtonFilters() {
  // Get Dark Mode Context
  const { darkMode } = useContext(DarkMode);

  // Get Projects
  const { AllProjects, FilterProjects } = useProjects();

  // Get Translation
  const { t } = useTranslation();

  // State
  const [activeFilter, setActiveFilter] = useState("all");

  // Button Filters Styles
  const buttonFiltersStyles = {
    button: `
    button
    group
    btn
    capitalize
    relative
    z-1
    overflow-hidden
    border-2
    border-red-400/20
    hover:border-0
    rounded-2xl
    shadow-2xl
    bg-red-500/10
    text-red-500


    text-lg

    px-4
    lg:py-7.5
    py-6

    lg:w-50

    transition-all
    duration-1000
  `,

    shadow: darkMode
      ? "shadow-red-500/25 hover:shadow-red-500/60"
      : "shadow-red-950/80 hover:shadow-red-600/50",

    icon: `
    w-5
    h-5
    shrink-0
    text-red-500
    group-hover:text-blue-100
    transition-all
    duration-1000
    group-hover:translate-x-2
    group-hover:-translate-y-2
    group-hover:rotate-12
  `,

    activeBackground: `
    absolute
    inset-0
    z-0
    h-full
    w-full
    rounded-2xl
    bg-red-500
  `,

    content: `
    relative
    z-20
    flex
    items-center
    justify-center
    gap-2
    w-full
    text-center
    leading-tight
  `,
  };

  // Filter Handler
  const handleFilter = (value) => {
    setActiveFilter(value);

    if (value === "all") {
      AllProjects();
      return;
    }

    FilterProjects(value);
  };

  return (
    <>
      {/* Filter Buttons */}
      {filterButtons.map((button, index) => {
        // Check Active Filter
        const isActive = activeFilter === button.value;

        return (
          <motion.button
            key={button.id}
            onClick={() => handleFilter(button.value)}
            initial={{
              opacity: 0,
              y: 40,
              scale: 0.85,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            transition={{
              duration: 0.9,
              delay: index * 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{
              scale: 1.07,
              y: -6,
            }}
            whileTap={{
              scale: 0.92,
              y: 1,
            }}
            className={`
              ${buttonFiltersStyles.button}
              ${buttonFiltersStyles.shadow}
            `}
          >
            {/* Active Background */}
            {isActive && (
              <motion.span
                layoutId="activeFilter"
                className={buttonFiltersStyles.activeBackground}
                transition={{
                  type: "spring",
                  stiffness: 250,
                  damping: 28,
                  mass: 1.2,
                }}
              />
            )}

            {/* /////////////////////////////////////////////////////////////////////////////////////////////// */}
            {/* /////////////////////////////////////////////////////////////////////////////////////////////// */}
            {/* /////////////////////////////////////////////////////////////////////////////////////////////// */}

            {/* Button Content */}
            <span
              className={`
                ${buttonFiltersStyles.content}
                ${isActive ? "text-blue-100" : ""}
              `}
            >
              {/* Button Label */}
              <motion.span
                animate={{
                  x: isActive ? 2 : 0,
                }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 20,
                }}
                style={{
                  letterSpacing: "0.5px",
                  wordSpacing: "1px",
                  lineHeight: "25px",
                }}
              >
                {t(button.label.toLowerCase())}
              </motion.span>

              {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
              {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

              {/* Button Icon */}
              <ArrowUpRight className={buttonFiltersStyles.icon} />
            </span>
          </motion.button>
        );
      })}
    </>
  );
}
