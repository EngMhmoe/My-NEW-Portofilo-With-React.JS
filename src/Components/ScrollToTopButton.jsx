// Import React Hooks
import { useEffect, useState } from "react";

// Import Material UI Components
import { Fab } from "@mui/material";
import NavigationIcon from "@mui/icons-material/Navigation";

export default function ScrollToTopButton() {
  // Scroll State
  const [scrollYValue, setScrollYValue] = useState(false);

  // Scroll Effect
  useEffect(() => {
    const handleScroll = () => {
      setScrollYValue(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Scroll To Top Styles
  const scrollToTopStyles = {
    container: `
      IconScrollBar
      fixed
      bottom-15
      right-6
      ${scrollYValue ? "" : "hidden"}
    `,

    fab: {
      boxShadow: "0px 1px 25px red",
    },
  };

  // Scroll To Top
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className={scrollToTopStyles.container} onClick={handleScrollToTop}>
      {/* Scroll To Top Button => OK */}
      <Fab
        variant="circular"
        size="small"
        color="error"
        style={scrollToTopStyles.fab}
      >
        <NavigationIcon />
      </Fab>
    </div>
  );
}
