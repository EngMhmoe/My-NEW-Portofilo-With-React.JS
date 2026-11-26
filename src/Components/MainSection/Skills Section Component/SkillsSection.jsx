// Import Styles
import "../../../styles/skillsMe.css";

// Import React Intersection Observer
import { useInView } from "react-intersection-observer";

// Import Skills Section Data
import { skillsSection } from "../../../Data/Skills Component/skillsSection";

// Import UI Components
import SectionHeader_PortfolioContent from "../../../UI/SectionHeader";
import SkillsDetails from "./Skills Details/SkillsDetails";

export default function SkillsSection() {
  // Get InView State
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.5,
  });

  // Skills Section Styles
  const skillsSectionStyles = {
    container: `
      relative
      overflow-hidden
      z-0
      flex
      flex-col
      gap-15
    `,
  };

  return (
    <section className={skillsSectionStyles.container}>
      {/* SectionHeader PortfolioContent => OK */}
      <header ref={ref}>
        <SectionHeader_PortfolioContent
          Badge="skills"
          Title={skillsSection.title}
          Description={skillsSection.description}
        />
      </header>

      {/* ///////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////// */}

      {/* Skills Details => OK */}
      <SkillsDetails InView={inView} />
    </section>
  );
}
