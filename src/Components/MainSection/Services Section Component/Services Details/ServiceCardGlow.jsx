import { useContext } from "react";

// Import Dark Mode Context
import DarkMode from "../../../../context/ContextDarkMode";

export default function ServiceCardGlow() {
  // Get Dark Mode Context
  const { darkMode } = useContext(DarkMode);

  // Service Card Glow Styles
  const serviceCardGlowStyles = `
    pointer-events-none
    absolute
    inset-0
    rounded-4xl
    bg-gradient-to-br
    ${darkMode ? "from-red-400/40" : "from-red-500/25"}
    via-transparent
    to-transparent
    opacity-65
    transition-opacity
    duration-1000
    group-hover:opacity-100
  `;

  return <div className={serviceCardGlowStyles} />;
}
