// Import UI Components
import SectionHeader_PortfolioContent from "../../UI/SectionHeader";
import ContainerContentUS from "./ContainerContentUS";

// Import Contact Section Data
import { contactSection } from "../../Data/ContactUS Component/contactSection";

export default function ContactUsSection() {
  // Contact Section Styles
  const contactSectionStyles = {
    container: `
      flex
      flex-col
      gap-15
    `,
  };

  return (
    <div className={contactSectionStyles.container}>
      {/* SectionHeader PortfolioContent => OK */}
      <SectionHeader_PortfolioContent
        Badge="communication"
        Title={contactSection.title}
        Description={contactSection.description}
      />

      {/* ///////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////// */}

      {/* Contact Content => NO */}
      <ContainerContentUS />
    </div>
  );
}
