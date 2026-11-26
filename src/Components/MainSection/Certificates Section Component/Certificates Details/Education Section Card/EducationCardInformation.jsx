// Import React Hooks
import { useContext } from "react";

// Import Translation
import { useTranslation } from "react-i18next";

// Import Dark Mode Context
import DarkMode from "../../../../../context/ContextDarkMode";

// Import Icons
import { CalendarDays, MapPin, Award } from "lucide-react";

export default function EducationCardInformation({
  institution,
  duration,
  grade,
}) {
  // Get Dark Mode Context
  const { darkMode } = useContext(DarkMode);

  // Get Translation
  const { t } = useTranslation();

  // Icon Size
  const size = 20;

  // Education Card Information Styles
  const educationCardInformationStyles = {
    information: `
      mb-4
      flex
      items-center
      gap-2
      text-sm
      capitalize
      ${darkMode ? "text-red-950/60" : "text-orange-50/60"}
    `,

    informationIcon: `
      shrink-0
      text-red-400
    `,

    duration: `
      mb-4
      flex
      items-center
      gap-2
      text-sm
      capitalize
      ${darkMode ? "text-red-950/60" : "text-orange-50/60"}
    `,

    grade: `
      mb-6
      flex
      items-center
      gap-2
      text-sm
      capitalize
      ${darkMode ? "text-red-950/60" : "text-orange-50/60"}
    `,
  };

  return (
    <div>
      {/* Education Institution */}
      <div className={educationCardInformationStyles.information}>
        <MapPin
          size={size}
          className={educationCardInformationStyles.informationIcon}
        />

        <span>{t(institution)}</span>
      </div>

      {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
      {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

      {/* Education Duration */}
      <div className={educationCardInformationStyles.duration}>
        <CalendarDays
          size={size}
          className={educationCardInformationStyles.informationIcon}
        />

        <span>{t(duration)}</span>
      </div>

      {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
      {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

      {/* Education Grade */}
      <div className={educationCardInformationStyles.grade}>
        <Award
          size={size}
          className={educationCardInformationStyles.informationIcon}
        />

        <span>{t(grade)}</span>
      </div>
    </div>
  );
}
