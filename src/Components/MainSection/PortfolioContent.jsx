// Import UI Components
import AboutSection from "./About Section Component/AboutSection";
import ServicesSection from "./Services Section Component/ServicesSection";
import SkillsSection from "./Skills Section Component/SkillsSection";
import CertificatesSection from "./Certificates Section Component/CertificatesSection";

import Projects from "./ProJectsComponent/Projects";

export default function PortfolioContent() {
  // Portfolio Content Styles
  const portfolioContentStyles = {
    container: "text-blue-100 flex flex-col gap-70",
  };

  return (
    <div className={portfolioContentStyles.container}>
      {/* About Me => OK */}
      <section id="About">
        <AboutSection />
      </section>

      {/* ////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////// */}

      {/* Services => OK */}
      <section id="Services">
        <ServicesSection />
      </section>

      {/* ////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////// */}

      {/* Skills => OK */}
      <section id="Skills">
        <SkillsSection />
      </section>

      {/* ////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////// */}

      {/* Education & Certifications => OK */}
      <section id="Certificates">
        <CertificatesSection />
      </section>

      {/* ////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////// */}

      {/* Projects => OK */}
      <section id="Projects">
        <Projects />
      </section>
    </div>
  );
}
