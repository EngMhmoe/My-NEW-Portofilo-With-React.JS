// Import React Hooks
import { useContext } from "react";

// Import Translation
import { useTranslation } from "react-i18next";

// Import Dark Mode Context
import DarkMode from "../../../../context/ContextDarkMode";

export default function ServiceCardTitle({ Service }) {
  // Get Dark Mode Context
  const { darkMode } = useContext(DarkMode);

  // Get Translation
  const { t } = useTranslation();

  // Service Card Title Styles
  const serviceCardTitleStyles = `
      mb-3
      md:text-3xl
      text-2xl
      font-semibold
      capitalize
      duration-1000
      ${
        darkMode
          ? "text-red-900 group-hover:text-red-700/95"
          : "text-blue-200 group-hover:text-[#d43c5d]"
      }
  `;

  return (
    <h1 className={serviceCardTitleStyles}>{t(Service.title.toLowerCase())}</h1>
  );
}
