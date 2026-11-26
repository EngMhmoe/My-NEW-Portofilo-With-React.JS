// Import React Hooks
import { useContext } from "react";

// Import Dark Mode Context
import DarkMode from "../../../context/ContextDarkMode";

export default function ServicesBackground() {
  // Get Dark Mode Context
  const { darkMode } = useContext(DarkMode);

  // Services Background Styles
  const servicesBackgroundStyles = `
    pointer-events-none
    absolute
    left-1/2
    top-1/3
    -z-10
    h-full
    w-full
    max-w-full
    -translate-x-1/2
    -translate-y-1/2
    rounded-full
    blur-[400px]
    ${darkMode ? "sm:bg-red-400/7 bg-red-400/9" : "sm:bg-red-500/12 bg-red-500/15"}
  `;

  return <div className={servicesBackgroundStyles} />;
}
