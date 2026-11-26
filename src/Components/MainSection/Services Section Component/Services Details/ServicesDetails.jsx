// Import React Hooks
import { useContext } from "react";

// Import Dark Mode Context
import DarkMode from "../../../../context/ContextDarkMode";

// Import Services Data
import { servicesDetailsItems } from "../../../../Data/Services Component/servicesDetailsItems";

// Import Motion
import { motion } from "framer-motion";

// Import UI Components
import FadeUpMotion from "../../../../UI/FadeUpMotion";

// Import Components
import ServiceCardGlow from "./ServiceCardGlow";
import ServiceCardCorner from "./ServiceCardCorner";
import ServiceCardIcon from "./ServiceCardIcon";
import ServiceCardTitle from "./ServiceCardTitle";
import ServiceCardDescription from "./ServiceCardDescription";
import ServiceCardFeatures from "./ServiceCardFeatures";

// Services Cards Container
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

// Services Card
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

export default function ServicesDetails() {
  // Get Dark Mode Context
  const { darkMode } = useContext(DarkMode);

  // Services Details Styles
  const servicesDetailsStyles = {
    grid: `
      grid
      h-full
      xl:grid-cols-3
      sm:grid-cols-2
      grid-cols-1
      gap-y-15
      xl:gap-x-7
      gap-x-5
    `,

    card: `
      group
      relative
      h-full
      rounded-4xl
      border-2
      md:p-6
      p-5
      shadow-lg
      transition-all
      duration-1000
      hover:shadow-2xl
      hover:shadow-red-500/20
      hover:-translate-y-4
    `,
    darkCard: darkMode
      ? `
        bg-[#f8faff]
        border-red-500/50
        hover:border-red-700/60
      `
      : `
        bg-[#0f0a0ac8]
        border-red-950
        shadow-red-700/20
        hover:border-red-500/50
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
      className={servicesDetailsStyles.grid}
    >
      {servicesDetailsItems.map((service) => (
        <FadeUpMotion key={service.id} delay={0.25} duration={0.9} y={70}>
          {/* Service Card */}
          <motion.div
            variants={cardVariants}
            whileTap={{
              scale: 0.98,
            }}
            className={`${servicesDetailsStyles.card} ${servicesDetailsStyles.darkCard}`}
          >
            {/* Glow Effect On Hover */}
            <ServiceCardGlow />

            {/* ///////////////////////////////////////////////////////////////////////////////////////////// */}
            {/* ///////////////////////////////////////////////////////////////////////////////////////////// */}
            {/* ///////////////////////////////////////////////////////////////////////////////////////////// */}

            {/* Service Card Content */}
            <div className="relative z-0 flex h-full flex-col">
              {/* Service Card Icon */}
              <ServiceCardIcon Service={service} />

              {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
              {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

              {/* Service Card Title */}
              <ServiceCardTitle Service={service} />

              {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
              {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

              {/* Service Card Description */}
              <ServiceCardDescription Service={service} />

              {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
              {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

              {/* Service Card Features */}
              <ServiceCardFeatures Service={service} />
            </div>

            {/* ///////////////////////////////////////////////////////////////////////////////////////////// */}
            {/* ///////////////////////////////////////////////////////////////////////////////////////////// */}
            {/* ///////////////////////////////////////////////////////////////////////////////////////////// */}

            {/* Corner Decoration */}
            <ServiceCardCorner />
          </motion.div>
        </FadeUpMotion>
      ))}
    </motion.section>
  );
}
