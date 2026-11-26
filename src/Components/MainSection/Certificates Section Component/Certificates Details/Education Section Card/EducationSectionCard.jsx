// Import UI Components
import CertificatesHeading from "../../../../../UI/CertificatesHeading";
import EducationCard from "./EducationCard";

export default function EducationSectionCard() {
  // Education Section Card Styles
  const educationSectionCardStyles = {
    container: `
      mt-15
      mb-20
    `,
  };

  return (
    <div className={educationSectionCardStyles.container}>
      {/* Certificates Heading */}
      <CertificatesHeading title={"education"} />

      {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
      {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

      {/* Education Card */}
      <EducationCard />
    </div>
  );
}
