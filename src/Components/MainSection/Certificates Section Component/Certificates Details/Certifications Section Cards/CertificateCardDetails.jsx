// Import React Hooks
import { useContext } from "react";

// Import Translation
import { useTranslation } from "react-i18next";

// Import Dark Mode Context
import DarkMode from "../../../../../context/ContextDarkMode";

// Import Icons
import { Building2 } from "lucide-react";

export default function CertificateCardDetails({
  titleCard,
  organizationCard,
}) {
  // Get Dark Mode Context
  const { darkMode } = useContext(DarkMode);

  // Get Translation
  const { t } = useTranslation();

  // Certificate Card Details Styles
  const certificateCardDetailsStyles = {
    title: `
      mb-2
      sm:text-3xl
      text-2xl
      font-extrabold
      bg-gradient-to-r
      via-red-400
      bg-clip-text
      text-transparent
      ${darkMode ? "from-red-900 to-purple-600" : "from-red-200 to-purple-400"}
    `,

    organization: `
      mb-5
      flex
      items-center
      gap-2.5
      sm:text-xl
      text-lg
      font-semibol
      font-Lobster
      ${darkMode ? "text-red-950" : "text-blue-50"}
    `,

    icon: `
      shrink-0
      ${darkMode ? "text-red-600" : "text-red-400"}
    `,
  };

  return (
    <div>
      {/* Certificate Title */}
      <h3
        style={{ letterSpacing: "0.5px" }}
        className={certificateCardDetailsStyles.title}
      >
        {t(titleCard)}
      </h3>

      {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
      {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

      {/* Certificate Organization */}
      <div
        style={{ letterSpacing: "2px", wordSpacing: "1px" }}
        className={certificateCardDetailsStyles.organization}
      >
        <Building2 size={22} className={certificateCardDetailsStyles.icon} />

        <span>{t(organizationCard)}</span>
      </div>
    </div>
  );
}
