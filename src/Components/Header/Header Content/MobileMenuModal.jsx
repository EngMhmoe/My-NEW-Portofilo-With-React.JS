// Import React Hooks
import { useContext, useEffect, useState } from "react";

// Import Translation
import { useTranslation } from "react-i18next";

// Import Icons
import { X } from "lucide-react";

// Import Dark Mode Context
import ContextDarkMode from "../../../context/ContextDarkMode";

// Import Menu Links Data
import { headerNavigationLinks } from "../../../Data/Header Component/headerNavigation-Links";

// Import UI Components
import IconDarkMode from "../../../UI/IconDarkMode";
import SelectedLanguage from "../../../UI/SelectedLanguage";

export default function MobileMenuModal({ isOpen, onClose }) {
  // Get Translation
  const { t } = useTranslation();

  // Get Dark Mode Context
  const { darkMode } = useContext(ContextDarkMode);

  // Active Link State
  const [activeLink, setActiveLink] = useState("#Home");

  // Mobile Menu Modal Styles
  const mobileMenuModalStyles = {
    modal: (darkMode) => `
    fixed
    inset-0
    z-[9999]
    overflow-hidden
    transition-colors
    duration-1500
    ${
      darkMode
        ? "bg-gradient-to-br from-[#f8f9fc] via-[#eef1f8] to-[#e8eaf6] before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_20%_20%,rgba(59,100,246,0.16),transparent_35%),radial-gradient(circle_at_85%_80%,rgba(100,90,206,0.16),transparent_35%)] before:pointer-events-none"
        : "bg-gradient-to-br from-black via-[#111827] to-[#09090b] before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_20%_20%,rgba(59,100,246,0.16),transparent_35%),radial-gradient(circle_at_85%_80%,rgba(100,90,206,0.16),transparent_35%)] before:pointer-events-none"
    }  `,

    header: (darkMode) => `
    h-[85px]
    w-full
    flex
    items-center
    justify-between
    px-5
    border-b
    transition-colors
    duration-1000
    shadow-lg
    ${
      darkMode
        ? "border-black/10 bg-white/70 shadow-red-500/15"
        : "border-white/10 bg-white/[0.02] shadow-blue-500/15"
    }
  `,

    closeButton: (darkMode) => `
    w-10
    h-10
    rounded-full
    flex
    items-center
    justify-center
    shadow-lg
    cursor-pointer
    transition-all
    duration-1500
    hover:scale-115
    hover:rotate-360
    active:scale-100
    ${
      darkMode
        ? "bg-black/10 text-black hover:bg-red-600 hover:text-white hover:text-white shadow-red-600/30 hover:shadow-red-600/80"
        : "bg-white/10 text-white hover:bg-red-600 hover:text-white shadow-red-900/30 hover:shadow-red-500/80"
    }
  `,

    controls: "flex items-center xl:gap-10 gap-5",

    navigation: `
    h-[calc(100dvh-70px)]
    w-full
    flex
    items-center
    justify-center
    overflow-hidden
    px-7
  `,

    list: `
    w-full
    max-w-[900px]
    flex
    flex-col
    items-center
    justify-center
    gap-5
  `,

    listItem: "w-full",

    link: (darkMode, isActive) => `
    group
    relative
    flex
    items-center
    justify-center
    w-full
    py-5
    sm:text-4xl
    text-3xl
    font-extrabold
    font-Jost
    tracking-wide
    transition-all
    duration-900
    capitalize
    ${
      darkMode
        ? "text-red-950 hover:text-red-600"
        : "text-white/90 hover:text-red-400"
    }
    hover:scale-[1.06]
    ${isActive ? "scale-[1.06]" : ""}
    ${isActive ? (darkMode ? "!text-red-600" : "!text-red-400") : ""}
  `,

    number: (darkMode, isActive) => `
    absolute
    left-0
    text-[17px]
    font-semibold
    font-Lobster
    group-hover:text-red-500
    transition-all
    duration-1200
    ${darkMode ? "text-red-600/50" : "text-red-400/50"}
    ${isActive ? "!text-red-500" : ""}
  `,

    arrow: (isActive) => `
    absolute
    right-0
    opacity-0
    translate-x-10
    font-extrabold
    group-hover:opacity-100
    group-hover:translate-x-0
    text-red-500
    text-5xl
    transition-all
    duration-1200
    ${isActive ? "!opacity-100 !translate-x-0" : ""}
  `,
  };

  // Close With ESC
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Don't Render When Closed
  if (!isOpen) return null;

  // Handle Navigation Link Click
  const handleLinkClick = (event, item) => {
    const label = item.label?.toLowerCase();

    onClose();

    if (label === "Home" || item.href === "#Home") {
      event.preventDefault();

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <main className={mobileMenuModalStyles.modal(darkMode)}>
      {/* Modal Header */}
      <header className={mobileMenuModalStyles.header(darkMode)}>
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation"
          className={mobileMenuModalStyles.closeButton(darkMode)}
        >
          <X size={24} strokeWidth={2} />
        </button>

        {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
        {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

        {/* Header Controls */}
        <section className={mobileMenuModalStyles.controls}>
          {/* Dark Mode */}
          <IconDarkMode />

          {/* Language Selector */}
          <SelectedLanguage />
        </section>
      </header>

      {/* /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* Navigation Links */}
      <nav className={mobileMenuModalStyles.navigation}>
        <ul className={mobileMenuModalStyles.list}>
          {headerNavigationLinks.map((item, index) => {
            const isActive = activeLink === item.href;

            return (
              <li key={index} className={mobileMenuModalStyles.listItem}>
                <a
                  href={item.href}
                  aria-label={item.label}
                  onClick={(event) => {
                    setActiveLink(item.href);
                    handleLinkClick(event, item);
                  }}
                  className={mobileMenuModalStyles.link(darkMode, isActive)}
                >
                  {/* Link Number */}
                  <span
                    className={mobileMenuModalStyles.number(darkMode, isActive)}
                  >
                    0{index + 1}
                  </span>

                  {/* Link Label */}
                  <span>{t(item.label.toLowerCase())}</span>

                  {/* Link Arrow */}
                  <span className={mobileMenuModalStyles.arrow(isActive)}>
                    →
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </main>
  );
}
