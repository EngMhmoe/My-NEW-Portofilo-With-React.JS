// Import React Hooks
import { useContext } from "react";

// Import Translation
import { useTranslation } from "react-i18next";

// Import Dark Mode Context
import DarkMode from "../context/ContextDarkMode";

// Import Icons
import { GraduationCap, Award } from "lucide-react";

export default function CertificatesHeading({ title }) {
  // Get Dark Mode Context
  const { darkMode } = useContext(DarkMode);

  // Get Translation
  const { t } = useTranslation();

  // Certificates Heading Styles
  const certificatesHeadingStyles = {
    container: `
      mb-7
      flex
      items-center
      gap-3
    `,

    iconWrapper: `
      flex
      h-12
      w-12
      items-center
      justify-center
      rounded-xl
      bg-red-600/15
      text-red-500
    `,

    title: `
      sm:text-4xl
      text-3xl
      font-Lobster
      uppercase
      ${darkMode ? "text-red-900" : "text-orange-100"}
    `,
  };

  return (
    <div className={certificatesHeadingStyles.container}>
      <div className={certificatesHeadingStyles.iconWrapper}>
        {title === "education" && <GraduationCap size={30} />}

        {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
        {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

        {/* Certifications Icon */}
        {title === "certifications" && <Award size={30} />}
      </div>

      {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
      {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

      <h3
        style={{ letterSpacing: "2px" }}
        className={certificatesHeadingStyles.title}
      >
        {t(title)}
      </h3>
    </div>
  );
}
