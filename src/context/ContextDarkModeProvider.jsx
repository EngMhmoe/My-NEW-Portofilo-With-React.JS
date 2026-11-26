// Import React Hooks
import { useState } from "react";

// Import Dark Mode Context
import ContextDarkMode from "./ContextDarkMode";

export default function ContextDarkModeProvider({ children }) {
  // Dark Mode State
  const [darkMode, setDarkMode] = useState(false);

  // Context Provider
  return (
    <ContextDarkMode.Provider
      value={{
        darkMode: darkMode,
        setDarkMode: setDarkMode,
      }}
    >
      {children}
    </ContextDarkMode.Provider>
  );
}
