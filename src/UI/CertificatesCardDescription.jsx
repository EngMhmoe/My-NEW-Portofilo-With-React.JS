// Import React Hooks
import { useContext } from "react";

// Import Translation
import { useTranslation } from "react-i18next";

// Import Dark Mode Context
import DarkMode from "../context/ContextDarkMode";

export default function CertificatesCardDescription({ description }) {
  // Get Dark Mode Context
  const { darkMode } = useContext(DarkMode);

  // Get Translation
  const { t } = useTranslation();

  // Certificates Card Description Styles
  const certificatesCardDescriptionStyles = {
    description: `
      mb-8
      max-w-3xl
        flex-1

      leading-6.5
      ${darkMode ? "text-red-950/60" : "text-blue-100/50"}
    `,
  };

  return (
    <p className={certificatesCardDescriptionStyles.description}>
      {t(description)}
    </p>
  );
}
