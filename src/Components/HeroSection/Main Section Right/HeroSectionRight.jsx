// Import Motion
import { motion } from "motion/react";

// Import Image
import img from "/Images/Image My Person/myPhoto-removebg-preview.png";

// Image Animation
const imageAnimation = {
  initial: {
    scale: 0,
    opacity: 0,
  },

  animate: {
    scale: 1,
    opacity: 1,
  },

  transition: {
    duration: 1.5,
    ease: "easeOut",
  },
};

export default function MySectionRight() {
  // My Section Right Styles
  const mySectionRightStyles = {
    image: `
      duration-1600
      w-80
      h-140
      sm:w-70
      md:w-70
      lg:w-90
      xl:w-120
      lg:ml-10
      xl:ml-0
      drop-shadow-[0px_0px_5px_rgba(239,68,68,0.3)]
    `,
  };

  return (
    <div>
      {/* My Image */}
      <motion.img
        {...imageAnimation}
        src={img}
        alt="MyPhoto"
        id="MyPhoto"
        className={mySectionRightStyles.image}
      />
    </div>
  );
}
