// Import React Hooks
import { useContext } from "react";

// Import Styles
import "../../styles/header.css";

// Import UI Components
import HeaderContent from "./Header Content/HeaderContent";

// Import Dark Mode Context
import ContextDarkMode from "../../context/ContextDarkMode";

// Import Material UI Components
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";

export default function Header() {
  // Get Dark Mode Context
  const { darkMode } = useContext(ContextDarkMode);

  // Header Styles
  const headerStyles = {
    container: `
      ${darkMode ? "shadow-2xl shadow-red-500/40" : "shadow-2xl shadow-red-400/20"}
      overflow-hidden
    `,

    toolbar: `
      flex flex-row-reverse items-center justify-center
      ${darkMode ? "bg-white" : "bg-[#090909]"}
    `,

    toolbarInline: darkMode ? {} : { boxShadow: "2px 2px 5px black" },
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <div className={headerStyles.container}>
        <Toolbar
          className={headerStyles.toolbar}
          style={headerStyles.toolbarInline}
        >
          {/* Dark Mode + Navigation Links */}
          <HeaderContent />
        </Toolbar>
      </div>
    </Box>
  );
}
