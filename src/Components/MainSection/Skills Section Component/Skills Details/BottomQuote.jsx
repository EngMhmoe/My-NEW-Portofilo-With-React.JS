// Import React Hooks
import { useContext } from "react";

// Import Translation
import { useTranslation } from "react-i18next";

// Import Dark Mode Context
import DarkMode from "../../../../context/ContextDarkMode";

export default function BottomQuote() {
  // Get Dark Mode Context
  const { darkMode } = useContext(DarkMode);

  // Get Translation
  const { t } = useTranslation();

  // Bottom Quote Styles
  const bottomQuoteStyles = {
    container: `
      flex
      justify-center
      text-center
    `,

    quoteContainer: `
      flex
      items-center
      text-muted-foreground
      font-bold
      font-Lobster
      italic
      text-lg
      uppercase
    `,

    divider: `
      w-50
      h-px
      bg-gradient-to-r
      from-transparent
      via-red-500
      to-transparent
    `,

    quote: `
      ${darkMode ? "text-red-700" : "text-red-400"}
    `,
  };

  return (
    <div className={bottomQuoteStyles.container}>
      <div className={bottomQuoteStyles.quoteContainer}>
        {/* Left Divider */}
        <div className={bottomQuoteStyles.divider} />

        {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
        {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

        {/* Quote */}
        <span
          style={{ letterSpacing: "3px", wordSpacing: "4px" }}
          className={bottomQuoteStyles.quote}
        >
          "
          {t(
            "Clean code, modern interfaces, seamless experiences".toLowerCase(),
          )}
          "
        </span>

        {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
        {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

        {/* Right Divider */}
        <div className={bottomQuoteStyles.divider} />
      </div>
    </div>
  );
}
