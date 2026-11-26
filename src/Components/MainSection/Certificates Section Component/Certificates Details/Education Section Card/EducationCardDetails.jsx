// Import React Hooks
import { useContext } from "react";

// Import Translation
import { useTranslation } from "react-i18next";

// Import Dark Mode Context
import DarkMode from "../../../../../context/ContextDarkMode";

export default function EducationCardDetails({ degree, field }) {
  // Get Translation
  const { t } = useTranslation();

  // Get Dark Mode Context
  const { darkMode } = useContext(DarkMode);

  // Education Card Details Styles
  const educationCardDetailsStyles = {
    degree: `
      mb-2
      lg:text-4xl
      sm:text-3xl
      text-2xl
      font-bold
      bg-gradient-to-r
      via-red-500
      to-purple-500
      bg-clip-text
      text-transparent
      capitalize
      ${darkMode ? "from-red-900 " : "from-red-200"}
    `,

    field: `
      mb-5
      text-xl
      font-Lobster
      capitalize
      ${darkMode ? "text-red-950" : "text-blue-50"}
    `,
  };

  return (
    <div>
      {/* Education Degree */}
      <h3
        style={{ letterSpacing: "1px", wordSpacing: "3px" }}
        className={educationCardDetailsStyles.degree}
      >
        {t(degree)}
      </h3>

      {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
      {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

      {/* Education Field */}
      <h4
        style={{ letterSpacing: "2px", wordSpacing: "1px" }}
        className={educationCardDetailsStyles.field}
      >
        {t(field)}
      </h4>
    </div>
  );
}
