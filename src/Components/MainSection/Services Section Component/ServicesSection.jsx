// Import UI Components
import ServicesBackground from "./ServicesBackground";
import SectionHeader_PortfolioContent from "../../../UI/SectionHeader";
import ServicesDetails from "./Services Details/ServicesDetails";

// Import services Section Data
import { servicesSection } from "../../../Data/Services Component/servicesSection";

export default function ServicesSection() {
  // Services Styles
  const servicesSectionStyles = {
    section: `
      relative
      z-0
      overflow-hidden
      text-blue-200
    `,

    container: `
      flex
      flex-col
      gap-15
    `,
  };

  return (
    <section className={servicesSectionStyles.section}>
      {/* Services Background => NO */}
      <ServicesBackground />

      {/* ///////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////// */}

      {/* Services Content => OK */}
      <div className={servicesSectionStyles.container}>
        {/* SectionHeader PortfolioContent => OK */}
        <SectionHeader_PortfolioContent
          Badge="services"
          Title={servicesSection.title}
          Description={servicesSection.description}
        />

        {/* ///////////////////////////////////////////////////////////////////////// */}
        {/* ///////////////////////////////////////////////////////////////////////// */}
        {/* ///////////////////////////////////////////////////////////////////////// */}

        {/* Services Details => OK */}
        <ServicesDetails />
      </div>
    </section>
  );
}
