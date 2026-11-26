// Import React Hooks
import { useContext } from "react";

// Import Context
import DarkMode from "../../context/ContextDarkMode";

// Import Styles
import "../../styles/footer.css";

// Import Footer Components
import TopHeaderFooter from "./TopHeaderFooter";
import MainContainerFooter from "./MainContainerFooter";
import BottomHeaderFooter from "./BottomHeaderFooter";

export default function Footer() {
  // Dark Mode
  const { darkMode } = useContext(DarkMode);

  // Footer Styles
  const footerStyles = `
    shadow-2xl
    ${
      darkMode
        ? "bg-[#f2f7fc] text-red-950 shadow-[#5d00003f]"
        : "bg-[#121212] text-orange-50 shadow-red-500/15"
    }
  `;

  return (
    <footer className={footerStyles}>
      {/* Top Header Footer => OK */}
      <TopHeaderFooter />

      {/* ///////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////// */}

      {/* Main Container Footer => OK */}
      <MainContainerFooter />

      {/* ///////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////// */}

      {/* Bottom Header Footer => OK */}
      <BottomHeaderFooter />
    </footer>
  );
}
