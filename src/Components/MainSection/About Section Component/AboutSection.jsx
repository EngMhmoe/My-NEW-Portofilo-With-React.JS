// Import Styles
import "../../../styles/aboutMe.css";

// Import About Section Data
import { aboutSection } from "../../../Data/About Component/aboutSection";

// Import UI Components
import SectionHeader_PortfolioContent from "../../../UI/SectionHeader";
import AboutDetails from "./AboutDetails";

export default function AboutSection() {
  // About Section Styles
  const aboutSectionStyles = {
    container: `
      flex
      flex-col
      gap-15
    `,
  };

  return (
    <div className={aboutSectionStyles.container}>
      {/* SectionHeader PortfolioContent => OK */}
      <SectionHeader_PortfolioContent
        Badge="about me"
        Title={aboutSection.title}
        Description={aboutSection.description}
      />

      {/* ///////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////// */}

      {/* About Details => OK */}
      <AboutDetails />
    </div>
  );
}
