// Import React Hooks
import { useEffect } from "react";

// Import Translation
import { useTranslation } from "react-i18next";

// Custom Hook
const useDocumentLanguage = () => {
  // Get Current Language
  const { i18n } = useTranslation();

  // Update Document Language and Direction
  useEffect(() => {
    document.documentElement.lang = i18n.language;

    document.documentElement.dir = i18n.language === "ar" ? "rtl" : "ltr";
  }, [i18n.language]);
};

// Export Custom Hook
export default useDocumentLanguage;