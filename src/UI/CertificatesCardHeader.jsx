// Import Translation
import { useTranslation } from "react-i18next";

// Import Icons
import { Award, GraduationCap } from "lucide-react";

// Component
export default function CertificatesCardHeader({ titleIcon, badge }) {
  // Get Translation
  const { t } = useTranslation();

  // Icon Size
  const size = 40;

  // Certificates Card Header Styles
  const certificatesCardHeaderStyles = {
    container: `
      mb-8
      flex
      items-start
      justify-between
      gap-5
    `,

    graduationIcon: `
      flex
      h-15
      w-15
      shrink-0
      items-center
      justify-center
      rounded-2xl
      border
      border-red-600/25
      bg-red-700/15
      text-red-400
      shadow-[0_0_55px_rgba(220,20,60,0.12)]
    `,

    educationBadge: `
      rounded-full
      border
      border-red-600/20
      bg-red-700/15
      text-red-400
      text-center
      px-5
      py-2
      text-sm
      font-bold
      uppercase
      tracking-wider
    `,
  };

  return (
    <header className={certificatesCardHeaderStyles.container}>
      <div className={certificatesCardHeaderStyles.graduationIcon}>
        {/* Education Icon */}
        {titleIcon === "education" && <GraduationCap size={size} />}

        {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
        {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

        {/* Certifications Icon */}
        {titleIcon === "certifications" && <Award size={size} />}
      </div>

      {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
      {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

      {/* Section Title */}
      <span className={certificatesCardHeaderStyles.educationBadge}>
        {t(badge)}
      </span>
    </header>
  );
}
