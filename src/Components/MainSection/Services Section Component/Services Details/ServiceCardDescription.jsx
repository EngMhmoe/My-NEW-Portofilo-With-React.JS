// Import React Hooks
import { useContext } from "react";

// Import Translation
import { useTranslation } from "react-i18next";

// Import Dark Mode Context
import DarkMode from "../../../../context/ContextDarkMode";

export default function ServiceCardDescription({ Service }) {
  // Get Dark Mode Context
  const { darkMode } = useContext(DarkMode);

  // Get Translation
  const { t } = useTranslation();

  // Service Card Description Styles
  const serviceCardDescriptionStyles = `
      mb-6
      capitalize
      sm:text-md
      md:text-sm
      xl:text-md
      ${darkMode ? "text-red-950/60" : "text-blue-100/70"}
  `;

  return (
    <p className={serviceCardDescriptionStyles}>
      {t(Service.description.toLowerCase())}.
    </p>
  );
}
