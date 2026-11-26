// Import React Hooks
import { useContext } from "react";

// Import Translation
import { useTranslation } from "react-i18next";

// Import Dark Mode Context
import Mohamed from "../../../../../context/ContextDarkMode";

export default function ProjectCardTags({ tags }) {
  // Get Dark Mode Context
  const { darkMode } = useContext(Mohamed);

  // Get Translation
  const { t } = useTranslation();

  // Project Card Tags Styles
  const projectCardTagsStyles = {
    container: `
      flex
      flex-wrap
      gap-x-2
      gap-y-3
    `,

    tag: `
      px-5
      py-1.5
      text-sm
      font-Lobster
      rounded-full
      rounded-tl-none
      transition-colors
      duration-1000
      capitalize
      shadow
      ${
        darkMode
          ? "bg-red-900 text-orange-200 hover:bg-red-800 hover:text-blue-50"
          : "bg-red-900 text-orange-100 hover:bg-red-800 hover:text-blue-50"
      }
    `,
  };

  return (
    <div className={projectCardTagsStyles.container}>
      {tags?.map((tag) => (
        <span
          style={{ letterSpacing: "1.5px" }}
          key={tag}
          className={projectCardTagsStyles.tag}
        >
          {t(tag)}
        </span>
      ))}
    </div>
  );
}
