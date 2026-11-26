// Import React Hooks
import { useContext } from "react";

// Import Translation
import { useTranslation } from "react-i18next";

// Import Dark Mode Context
import DarkMode from "../context/ContextDarkMode";

// Import Icons
import { ArrowUpRight, Eye } from "lucide-react";

export default function CertificateCardButton({ setIsModalOpen }) {
  // Get Dark Mode Context
  const { darkMode } = useContext(DarkMode);

  // Get Translation
  const { t } = useTranslation();

  // Certificate Card Button Styles
  const certificateCardButtonStyles = {
    button: `
      group
      button
      inline-flex
      justify-center
      items-center
      gap-3
      rounded-2xl
      bg-red-700/15
      px-5
      w-fit
      mt-aut
      py-3
      font-semibold
      font-Lobster
      text-red-400
      shadow
      text-xl
      transition-all
      duration-1000
      hover:bg-red-700
      hover:text-white
      hover:shadow-[0_0_25px_rgba(220,20,60,0.3)]
      capitalize
      ${darkMode ? "shadow-red-800/50" : "shadow-red-400/45"}
    `,

    arrow: `
      transition-transform
      duration-1000
      group-hover/button:-translate-y-0.5
      group-hover/button:translate-x-0.5
    `,
  };

  return (
    <button
      type="button"
      onClick={() => setIsModalOpen(true)}
      className={certificateCardButtonStyles.button}
    >
      {/* View Certificate Icon */}
      <Eye
        size={25}
        className={`font-extrabold group-hover:text-white ${darkMode ? "text-orange-500" : "text-orange-200"}`}
      />

      {/* +++++++++++++++++++++++++++++++++++++++++++++++++++ */}
      {/* +++++++++++++++++++++++++++++++++++++++++++++++++++ */}

      {/* Button Text */}
      <span style={{ letterSpacing: "2px", wordSpacing: "3px" }}>
        {t("view certificate")}
      </span>

      {/* +++++++++++++++++++++++++++++++++++++++++++++++++++ */}
      {/* +++++++++++++++++++++++++++++++++++++++++++++++++++ */}

      {/* Open Certificate Icon */}
      <ArrowUpRight size={17} className={certificateCardButtonStyles.arrow} />
    </button>
  );
}
