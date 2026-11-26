// Import Motion
import { motion } from "motion/react";

// Import Icons
import { ArrowDown } from "lucide-react";

// Scroll Indicator Variants
const scrollIndicatorVariants = {
  hidden: {
    opacity: 0,
    y: -10,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

// Scroll Indicator Animation
const scrollIndicatorAnimation = {
  animate: {
    y: [0, 8, 0],
  },

  transition: {
    duration: 1.5,
    ease: "easeInOut",
    repeat: Infinity,
  },
};

export default function ScrollIndicator() {
  // Scroll Indicator Styles
  const scrollIndicatorStyles = {
    container: `
      absolute
      left-[50%]
      -translate-x-1/2
      text-red-500
    `,

    icon: `
      mt-20
      h-10
      w-10
      text-muted-foreground
    `,
  };

  return (
    <motion.div
      className={scrollIndicatorStyles.container}
      variants={scrollIndicatorVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Scroll Down Arrow */}
      <motion.div {...scrollIndicatorAnimation}>
        <ArrowDown className={scrollIndicatorStyles.icon} />
      </motion.div>
    </motion.div>
  );
}
