// Import React Hooks
import { useContext } from "react";

// Import Translation
import { useTranslation } from "react-i18next";

// Import Icons
import { Code, Briefcase, Users } from "lucide-react";

// Import CountUp
import CountUp from "react-countup";

// Import Intersection Observer
import { useInView } from "react-intersection-observer";

// Import Dark Mode Context
import ContextDarkMode from "../../context/ContextDarkMode";

// Import Personal Stats Data
import { personalStats } from "../../Data/PersonalStats Component/personal-Stats";

// Import Motion
import { motion } from "motion/react";

// Import UI Components
import FadeUpMotion from "../../UI/FadeUpMotion";

// Personal Stats Icons
const personalStatsIcons = {
  Code,
  Briefcase,
  Users,
};

// Personal Stats Variants
const personalStatsVariants = {
  container: {
    hidden: {
      opacity: 0,
    },

    visible: {
      opacity: 1,

      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
        staggerChildren: 0.18,
        delayChildren: 0.1,
      },
    },
  },

  stat: {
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
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  },

  icon: {
    hidden: {
      opacity: 0,
      scale: 0.7,
      rotate: -8,
    },

    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,

      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  },
};

export default function PersonalStats() {
  // Get Intersection Observer
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.5,
  });

  // Get Dark Mode Context
  const { darkMode } = useContext(ContextDarkMode);

  // Get Translation
  const { t } = useTranslation();

  // Personal Stats Styles
  const personalStatsStyles = {
    section: `
      border-y-2
      py-15
      ${
        darkMode
          ? "border-red-400/15 bg-blue-100/20"
          : "border-red-400/15 bg-red-600/7"
      }
    `,

    container: "container m-auto",

    grid: `
      grid
      grid-cols-1
      gap-y-15
      sm:grid-cols-2
      md:grid-cols-3
    `,

    stat: `
      text-center
      group
      font-Lobster
      ${darkMode ? "text-red-900" : "text-blue-100"}
    `,

    iconContainer: `
      border
      border-red-500/20
      bg-red-400/10
      shadow-lg
      shadow-red-500/10
      duration-1000
      rounded-2xl
      inline-flex
      h-14
      w-14
      items-center
      justify-center
      mb-4
      transition-transform
      group-hover:scale-110
      font-bold
    `,

    icon: `
      h-7
      w-7
      text-red-500
    `,

    counter: `
      mb-2
      font-bold
      gradient-text
    `,

    count: `
      sm:text-4xl
      text-3xl
      font-bold
      text-red-400
    `,

    label: `
    lg:text-3xl
    md:text-2xl
      text-3xl
      text-muted-foreground
      capitalize
    `,
  };

  return (
    <motion.section
      ref={ref}
      className={personalStatsStyles.section}
      variants={personalStatsVariants.container}
      initial="hidden"
      animate="visible"
    >
      <div className={personalStatsStyles.container}>
        <motion.div className={personalStatsStyles.grid}>
          {personalStats.map((stat, index) => {
            const StatIcon = personalStatsIcons[stat.icon];

            return (
              <motion.div
                key={stat.id ?? stat.label ?? index}
                className={personalStatsStyles.stat}
                variants={personalStatsVariants.stat}
              >
                {/* Stat Icon */}
                <FadeUpMotion>
                  <motion.div
                    className={personalStatsStyles.iconContainer}
                    variants={personalStatsVariants.icon}
                  >
                    {StatIcon && (
                      <StatIcon className={personalStatsStyles.icon} />
                    )}
                  </motion.div>
                </FadeUpMotion>

                {/* /////////////////////////////////////////////////////////////////////////// */}
                {/* /////////////////////////////////////////////////////////////////////////// */}

                {/* Stat Counter */}
                <FadeUpMotion>
                  <h3 className={personalStatsStyles.counter}>
                    {inView && (
                      <span className={personalStatsStyles.count}>
                        <CountUp end={stat.value} duration={5} />
                        {stat.text}
                      </span>
                    )}
                  </h3>
                </FadeUpMotion>

                {/* /////////////////////////////////////////////////////////////////////////// */}
                {/* /////////////////////////////////////////////////////////////////////////// */}

                {/* Stat Label */}
                <FadeUpMotion>
                  <p className={personalStatsStyles.label}>
                    {t(stat.label.toLowerCase())}
                  </p>
                </FadeUpMotion>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </motion.section>
  );
}
