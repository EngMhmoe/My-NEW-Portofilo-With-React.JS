// Import Styles
import "../../../styles/projectMe.css";

// Import Projects Section Data
import { projectsSection } from "../../../Data/Projects Component/projectsSection";

// Import UI Components
import SectionHeader_PortfolioContent from "../../../UI/SectionHeader";
import ContainerProjects from "./ContainerProjects";

export default function Projects() {
  // Projects Section Styles
  const projectsSectionStyles = {
    container: `
      flex
      flex-col
      gap-15
    `,
  };

  return (
    <div className={projectsSectionStyles.container}>
      {/* SectionHeader PortfolioContent => OK */}
      <SectionHeader_PortfolioContent
        Badge="featured work"
        Title={projectsSection.title}
        Description={projectsSection.description}
      />

      {/* ///////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////// */}

      {/* Container Projects => OK */}
      <ContainerProjects />
    </div>
  );
}
