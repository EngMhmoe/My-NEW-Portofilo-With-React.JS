// Import React Hooks
import { useState } from "react";

// Import UI Components
import MobileMenuModal from "./MobileMenuModal";

export default function IconMenuBar() {
  // Menu State
  const [isOpen, setIsOpen] = useState(false);

  // Icon Menu Bar Styles
  const iconMenuBarStyles = {
    container: "flex items-center lg:hidden",

    button: `
      inline-flex
      flex-col
      items-center
      justify-center
      rounded-full
      w-10
      h-10
      bg-[#660000]
      border-0
      cursor-pointer
      p-0
      transition-transform
      duration-2000
      hover:scale-105
      active:scale-95
    `,

    line: `
      block
      mx-auto
      rounded-[2px]
      w-[26px]
      h-[2px]
      bg-white
      transition-all
      duration-1000
    `,

    secondLine: `
      block
      mx-auto
      rounded-[2px]
      w-[26px]
      h-[2px]
      bg-white
      mt-[6px]
      transition-all
      duration-1000
    `,

    modalContainer: "flex lg:hidden",
  };

  return (
    <main>
      {/* Menu Icon */}
      <div className={iconMenuBarStyles.container}>
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
          className={iconMenuBarStyles.button}
        >
          <span className={iconMenuBarStyles.line} />

          <span className={iconMenuBarStyles.secondLine} />
        </button>
      </div>

      {/* //////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* //////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* //////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* Mobile Menu Modal */}
      <section className={iconMenuBarStyles.modalContainer}>
        <MobileMenuModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
      </section>
    </main>
  );
}
