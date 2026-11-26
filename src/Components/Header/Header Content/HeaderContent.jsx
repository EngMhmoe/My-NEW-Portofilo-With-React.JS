// Import Material UI Components
import Box from "@mui/material/Box";

// Import Header Components
import HeaderNavigation from "./HeaderNavigation";
import IconMenuBar from "./IconMenuBar";
import IconDarkMode from "../../../UI/IconDarkMode";
import SelectedLanguage from "../../../UI/SelectedLanguage";

export default function HeaderContent() {
  // Header Content Styles
  const headerContentStyles = {
    container: "grow flex xl:justify-evenly justify-between items-center py-3",

    controls: "flex items-center justify-center xl:gap-10 gap-6",
  };

  return (
    <Box className={headerContentStyles.container}>
      {/* Menu ==> OK */}
      <IconMenuBar />

      {/* //////////////////////////////////////////////////////////////////////////////////// */}
      {/* //////////////////////////////////////////////////////////////////////////////////// */}
      {/* //////////////////////////////////////////////////////////////////////////////////// */}

      {/* Navigation Links ==> OK */}
      <HeaderNavigation />

      {/* //////////////////////////////////////////////////////////////////////////////////// */}
      {/* //////////////////////////////////////////////////////////////////////////////////// */}
      {/* //////////////////////////////////////////////////////////////////////////////////// */}

      {/* Header Controls */}
      <Box className={headerContentStyles.controls}>
        {/* Dark Mode ==> OK */}
        <IconDarkMode />

        {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
        {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

        {/* Language Selector ==> OK */}
        <SelectedLanguage />
      </Box>
    </Box>
  );
}
