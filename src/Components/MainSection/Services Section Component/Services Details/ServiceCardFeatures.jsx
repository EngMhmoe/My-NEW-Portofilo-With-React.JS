// Import React Hooks
import { useContext } from "react";

// Import Translation
import { useTranslation } from "react-i18next";

// Import Dark Mode Context
import DarkMode from "../../../../context/ContextDarkMode";

// Component
export default function ServiceCardFeatures({ Service }) {
  // Get Dark Mode Context
  const { darkMode } = useContext(DarkMode);

  // Get Translation
  const { t } = useTranslation();

  // Service Card Features Styles
  const serviceCardFeaturesStyles = {
    container: `
      mt-auto
      flex
      flex-wrap
      gap-y-5
      justify-between
      items-center
    `,
    feature: `
      capitalize
      px-4
      py-2

      font-Lobster
      rounded-3xl
      rounded-bl-none
      rounded-tr-none
      group-hover:rounded-3xl
      group-hover:rounded-tl-none
      group-hover:rounded-br-none
      text-muted-foreground
      transition-all
      duration-1000
      ${
        darkMode
          ? "text-orange-100 bg-red-500/90 group-hover:bg-red-600/15 group-hover:text-red-500"
          : "text-orange-100 bg-red-600/40 group-hover:bg-red-600/15 group-hover:text-red-400"
      }
    `,
  };

  return (
    <div className={serviceCardFeaturesStyles.container}>
      {Service.features.map((feature, featureIndex) => (
        <span
          style={{ letterSpacing: "1.5px", wordSpacing: "1px" }}
          key={featureIndex}
          className={serviceCardFeaturesStyles.feature}
        >
          {t(feature.toLowerCase())}
        </span>
      ))}
    </div>
  );
}
