// Import Certifications Section Data
import { certificatesSection } from "../../../Data/Certificates Component/certificatesSection";

// Import UI Components
import SectionHeader_PortfolioContent from "../../../UI/SectionHeader";
import CertificatesDetails from "./Certificates Details/CertificatesDetails";

export default function CertificatesSection() {
  // Certificates Section Styles
  const certificatesSectionStyles = {
    section: `
      w-full
    `,
  };

  return (
    <section className={certificatesSectionStyles.section}>
      {/* SectionHeader PortfolioContent => OK */}
      <SectionHeader_PortfolioContent
        Badge={"certifications"}
        Title={certificatesSection.title}
        Description={certificatesSection.description}
      />

      {/* ///////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////// */}

      {/* Certificates Details => OK */}
      <CertificatesDetails />
    </section>
  );
}
