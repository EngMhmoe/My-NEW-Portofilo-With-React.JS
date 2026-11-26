// Import React Hooks
import { useEffect, useState } from "react";

// Import Translation
import { useTranslation } from "react-i18next";

export default function useSelectedLang() {
  // Translation
  const { t, i18n } = useTranslation();

  // Selected Language State
  const [selectedLang, setSelectedLang] = useState("en");

  // Change Language
  const changeLanguage = (language) => {
    localStorage.setItem("selectedLang", language);

    setSelectedLang(language);

    i18n.changeLanguage(language);
  };

  // Get Stored Language
  useEffect(() => {
    const storedLanguage = localStorage.getItem("selectedLang") || "en";

    setSelectedLang(storedLanguage);

    i18n.changeLanguage(storedLanguage);
  }, []);



  return {
    t,
    selectedLang,
    changeLanguage,
  };
}