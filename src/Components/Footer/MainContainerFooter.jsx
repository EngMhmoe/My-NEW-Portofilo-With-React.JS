// Import Footer Components
import AboutMe from "./AboutMe";
import ServicesMe from "./ServicesMe";
import ContactMe from "./ContactMe";

export default function MainContainerFooter() {
  // Main Container Footer Styles
  const mainContainerFooterStyles = {
    container: `
      mx-6
      py-10
      text-center
      md:text-left
    `,

    grid: `
      grid
      grid-cols-1
      gap-15
      sm:gap-12
      md:gap-15
      lg:gap-10
      xl:gap-40
      md:grid-cols-2
      lg:grid-cols-3
    `,
  };

  return (
    <div className={mainContainerFooterStyles.container}>
      {/* Footer Content => OK */}
      <div className={mainContainerFooterStyles.grid}>
        {/* About Me => OK */}
        <AboutMe />

        {/* ///////////////////////////////////////////////////////////////////////// */}
        {/* ///////////////////////////////////////////////////////////////////////// */}

        {/* Services => OK */}
        <ServicesMe />

        {/* ///////////////////////////////////////////////////////////////////////// */}
        {/* ///////////////////////////////////////////////////////////////////////// */}

        {/* Contact => OK */}
        <ContactMe />
      </div>
    </div>
  );
}
