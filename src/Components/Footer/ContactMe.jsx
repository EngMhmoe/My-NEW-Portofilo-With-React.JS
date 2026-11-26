// Import React Hooks
import { useContext } from "react";

// Import Motion
import { motion } from "motion/react";

// Import Context
import DarkMode from "../../context/ContextDarkMode";

// Import Translation
import { useTranslation } from "react-i18next";

// Import Contact Data
import { contact } from "../../Data/Footer Component/contactMe.js";

export default function ContactMe() {
  // Dark Mode
  const { darkMode } = useContext(DarkMode);

  // Translation
  const { t } = useTranslation();

  // Contact Icons
  const contactIcons = {
    location: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className={darkMode ? "text-red-500" : "text-[#ffbfcd]"}
      >
        <path d="M11.47 3.84a.75.75 0 011.06 0l8.69 8.69a.75.75 0 101.06-1.06l-8.689-8.69a2.25 2.25 0 00-3.182 0l-8.69 8.69a.75.75 0 001.061 1.06l8.69-8.69z" />
        <path d="M12 5.432l8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 01-.75-.75v-4.5a.75.75 0 00-.75-.75h-3a.75.75 0 00-.75.75V21a.75.75 0 01-.75.75H5.625a1.875 1.875 0 01-1.875-1.875v-6.198a2.29 2.29 0 00.091-.086L12 5.43z" />
      </svg>
    ),

    email: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="text-[#027beb]"
      >
        <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z" />
        <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z" />
      </svg>
    ),

    phone: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="text-[#8a9ebd]"
      >
        <path
          fillRule="evenodd"
          d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z"
          clipRule="evenodd"
        />
      </svg>
    ),

    whatsapp: (
      <svg
        viewBox="0 0 448 512"
        xmlns="http://www.w3.org/2000/svg"
        className={darkMode ? "fill-green-600" : "fill-[#25D366]"}
      >
        <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
      </svg>
    ),
  };

  // Contact Me Styles
  const contactMeStyles = {
    container: `capitalize`,

    title: `
      mb-4
      flex
      gap-3
      items-center
      justify-center
      md:justify-start
      font-bold
      font-Jost
      uppercase
      text-2xl
      ${darkMode ? "text-red-800" : "text-[#ef5979]"}
    `,

    item: `
      mb-4
      flex
      items-center
      justify-center
      md:justify-start
    `,

    icon: `
      me-3
      [&>svg]:h-5
      [&>svg]:w-5
    `,
  };

  return (
    <motion.div
      className={contactMeStyles.container}
      initial={{
        opacity: 0,
        x: 45,
      }}
      animate={{
        opacity: 1,
        x: 0,
      }}
      transition={{
        duration: 1.3,
        delay: 0.35,
        ease: "easeOut",
      }}
    >
      {/* Section Title => OK */}
      <h4 className={contactMeStyles.title}>{t("contact")}</h4>

      {/* ///////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////// */}

      {/* Contact Items => OK */}
      <div>
        {contact.map(({ type, value }, index) => (
          <motion.p
            key={type}
            className={contactMeStyles.item}
            initial={{
              opacity: 0,
              x: 20,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.7,
              delay: 0.55 + index * 0.12,
              ease: "easeOut",
            }}
          >
            <span className={contactMeStyles.icon}>{contactIcons[type]}</span>

            {/* ///////////////////////////////////////////////////////////////////////// */}
            {/* ///////////////////////////////////////////////////////////////////////// */}

            {t(value.toLowerCase())}
          </motion.p>
        ))}
      </div>
    </motion.div>
  );
}
