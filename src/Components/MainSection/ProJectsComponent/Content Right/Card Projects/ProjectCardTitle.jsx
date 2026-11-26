// Import React Hooks
import { useContext } from "react";

// Import Translation
import { useTranslation } from "react-i18next";

// Import Dark Mode Context
import Mohamed from "../../../../../context/ContextDarkMode";

// Import Icons
import { ArrowUpRight } from "lucide-react";

export default function ProjectCardTitle({ title }) {
  // Get Dark Mode Context
  const { darkMode } = useContext(Mohamed);

  // Get Translation
  const { t } = useTranslation();

  // Project Card Title Styles
  const projectCardTitleStyles = {
    container: `
      flex
      items-start
      justify-between
      mb-4
    `,

    title: `
      lg:text-xl
      sm:text-2xl
      text-xl
      capitalize
      font-bold
      transition-colors
      duration-1000
      ${
        darkMode
          ? "text-red-900 group-hover:text-red-700"
          : "text-orange-100 group-hover:text-red-400"
      }
    `,

    arrowIcon: `
      w-6
      h-6
      opacity-0
      -translate-y-5
      translate-x-5
      group-hover:opacity-100
      group-hover:translate-y-0
      group-hover:translate-x-0
      group-hover:text-red-600
      transition-all
      duration-800
    `,
  };

  return (
    <div className={projectCardTitleStyles.container}>
      {/* Project Title */}
      <h1
        style={{ letterSpacing: "1px" }}
        className={projectCardTitleStyles.title}
      >
        {t(title)}
      </h1>

      {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
      {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

      {/* Arrow Icon */}
      <ArrowUpRight className={projectCardTitleStyles.arrowIcon} />
    </div>
  );
}
