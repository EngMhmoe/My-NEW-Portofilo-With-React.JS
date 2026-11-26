// Import React Hooks
import { useContext } from "react";

// Import Translation
import { useTranslation } from "react-i18next";

// Import Dark Mode Context
import Mohamed from "../../../../../context/ContextDarkMode";

export default function ProjectCardDescription({ description }) {
  // Get Dark Mode Context
  const { darkMode } = useContext(Mohamed);

  // Get Translation
  const { t } = useTranslation();

  // Project Card Description Styles
  const projectCardDescriptionStyles = {
    description: `
      text-sm
      leading-relaxed
      mb-5
      lg:line-clamp-3
      md:line-clamp-4
      line-clamp-3
      group-hover:line-clamp-none
      ${darkMode ? "text-red-950/75" : "text-blue-100/75"}
    `,
  };

  return (
    <p className={projectCardDescriptionStyles.description}>{t(description)}</p>
  );
}
