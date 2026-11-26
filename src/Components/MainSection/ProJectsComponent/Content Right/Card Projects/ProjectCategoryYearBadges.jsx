// Import Translation
import { useTranslation } from "react-i18next";

export default function ProjectCategoryYearBadges({ category, year }) {
  // Get Translation
  const { t } = useTranslation();

  // Project Category Year Badges Styles
  const projectCategoryYearBadgesStyles = {
    container: `
      absolute
      top-5
      right-5
      flex
      items-center
      gap-0
      capitalize
    `,

    category: `
      bg-red-700
      shadow-lg
      shadow-black
      font-bold
      font-Lobster
      text-blue-50
      text-[17px]
      px-3.5
      py-1.5
      rounded-full
      rounded-r-none
    `,

    year: `
      bg-warning
      text-red-900
      font-bold
      font-Lobster
      text-[17px]
      font-extrabold
      px-3.5
      py-1.5
      rounded-full
      rounded-l-none
    `,
  };

  return (
    <div dir="ltr" className={projectCategoryYearBadgesStyles.container}>
      {/* Category Badge */}
      <div
        style={{ letterSpacing: "2px" }}
        className={projectCategoryYearBadgesStyles.category}
      >
        {t(category)}
      </div>

      {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
      {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

      {/* Year Badge */}
      <div
        style={{ letterSpacing: "2px" }}
        className={projectCategoryYearBadgesStyles.year}
      >
        {t(year)}
      </div>
    </div>
  );
}
