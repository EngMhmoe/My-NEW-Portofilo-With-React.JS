// Import React Hooks
import { useContext } from "react";

// Import Animation
import Lottie from "lottie-react";
import doneAnimation from "/public/Animations/AlertDone/Check okey done.json";

// Import Context
import DarkMode from "../../context/ContextDarkMode";

// Import Translation
import { useTranslation } from "react-i18next";

export default function AlertDoneSendMassage() {
  // Dark Mode
  const { darkMode } = useContext(DarkMode);

  // Translation
  const { t } = useTranslation();

  // Success Message Styles
  const successMessageStyles = {
    container: `
      flex
      justify-center
      items-center
      gap-1
      text-lg
      font-extrabold
      font-Lobster
      mt-8
      ${darkMode ? "text-red-900" : "text-orange-200"}
    `,

    animation: {
      height: "40px",
    },
  };

  return (
    <div
      style={{ letterSpacing: "2px" }}
      className={successMessageStyles.container}
    >
      <Lottie
        animationData={doneAnimation}
        style={successMessageStyles.animation}
      />

      {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
      {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

      {t("your massage has been sent successfully")}
    </div>
  );
}
