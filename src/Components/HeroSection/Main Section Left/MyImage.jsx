// Import React Hooks
import { useContext } from "react";

// Import Dark Mode Context
import ContextDarkMode from "../../../context/ContextDarkMode";

// Import Material UI Icons
import VerifiedIcon from "@mui/icons-material/Verified";

// Import Motion
import { motion } from "motion/react";

export default function MyImage({ Image }) {
  // Get Dark Mode Context
  const { darkMode } = useContext(ContextDarkMode);

  // Image Styles
  const myImageStyles = {
    container: "Img flex items-center justify-start",

    image: darkMode ? "" : "img2 rounded-full",

    verified: {
      fontSize: "25px",
      color: "re",
    },
  };

  return (
    <div className={myImageStyles.container}>
      {/* My Image */}
      <motion.img
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{
          type: "spring",
          stiffness: 50,
          damping: 6,
        }}
        src={Image}
        alt="Mohamed's Profile"
        width={100}
        className={myImageStyles.image}
      />

      {/* /////////////////////////////////////////////////////////////////////////// */}
      {/* /////////////////////////////////////////////////////////////////////////// */}
      {/* /////////////////////////////////////////////////////////////////////////// */}

      {/* Verified Icon */}
      <div className="self-end">
        <VerifiedIcon color="primary" style={myImageStyles.verified} />
      </div>
    </div>
  );
}
