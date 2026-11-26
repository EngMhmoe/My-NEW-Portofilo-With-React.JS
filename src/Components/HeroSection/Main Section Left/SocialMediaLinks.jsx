// Import Translation
import { useTranslation } from "react-i18next";

// Import Motion
import { motion } from "motion/react";

// Import Social Media Links Data
import { socialMediaLinks } from "../../../Data/HerSection Component/socialMediaLinks";

// Motion Variants
const socialMediaVariants = {
  container: {
    hidden: {
      opacity: 0,
      y: 20,
      scale: 0.95,
    },

    visible: {
      opacity: 1,
      y: 0,
      scale: 1,

      transition: {
        duration: 2.5,
        ease: "easeOut",
        staggerChildren: 0.1,
        delayChildren: 0.15,
      },
    },
  },

  link: {
    hidden: {
      opacity: 0,
      y: 15,
    },

    visible: {
      opacity: 1,
      y: 0,

      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  },
};

// Motion Animations
const socialMediaAnimations = {
  hover: {
    y: -4,
    scale: 1.05,

    transition: {
      duration: 0.2,
      ease: "easeOut",
    },
  },

  tap: {
    scale: 0.95,
  },
};

// SVG Styles
const socialMediaSvgStyles = {
  default: {
    height: "1.2em",
    fill: "currentColor",
  },

  whatsapp: {
    width: "24px",
    height: "24px",
    fill: "currentColor",
  },
};

export default function SocialMediaLinks() {
  // Get Translation
  const { t } = useTranslation();

  // Social Media Links Styles
  const socialMediaLinksStyles = {
    container: `
      wrapper
      sm:w-fit w-full
      Links
      flex flex-row
      items-center
      sm:justify-start justify-evenly
      sm:gap-6 gap-4
      font-bold font-Lobster capitalize
    `,

    link: "icon border hover:border-0",

    listItem: "flex",
  };

  return (
    <motion.ul
      className={socialMediaLinksStyles.container}
      variants={socialMediaVariants.container}
      initial="hidden"
      animate="visible"
    >
      {socialMediaLinks.map((link) => (
        <motion.li
          key={link.name}
          className={socialMediaLinksStyles.listItem}
          variants={socialMediaVariants.link}
        >
          <motion.a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`${socialMediaLinksStyles.link} ${link.className}`}
            aria-label={link.name}
            whileHover={socialMediaAnimations.hover}
            whileTap={socialMediaAnimations.tap}
          >
            <span className="tooltip">{t(link.name)}</span>

            <svg
              viewBox={link.viewBox}
              style={
                link.name === "whatsapp"
                  ? socialMediaSvgStyles.whatsapp
                  : socialMediaSvgStyles.default
              }
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              {link.path && <path d={link.path} />}

              {link.paths?.map((path, index) => (
                <path key={index} d={path} />
              ))}
            </svg>
          </motion.a>
        </motion.li>
      ))}
    </motion.ul>
  );
}
