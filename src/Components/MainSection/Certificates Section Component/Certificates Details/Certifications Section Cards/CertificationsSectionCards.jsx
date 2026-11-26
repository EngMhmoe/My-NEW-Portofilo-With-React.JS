// Import certifications Data
import { certifications } from "../../../../../Data/Certificates Component/certifications";

// Import UI Components
import CertificatesHeading from "../../../../../UI/CertificatesHeading";
import CertificateCard from "./CertificateCard";

export default function CertificationsSectionCards() {
  // Certificates Details Styles
  const certificatesDetailsStyles = {
    educationSection: `
      mt-15
      mb-20
    `,

    certificationsGrid: `
      grid
      grid-cols-1
      lg:grid-cols-2
      gap-x-6
      gap-y-10
    `,
  };

  return (
    <div>
      {/* Certificates Heading */}
      <CertificatesHeading title={"certifications"} />

      {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
      {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

      {/* Certification Cards */}
      <div className={certificatesDetailsStyles.certificationsGrid}>
        {certifications.map((certificate, index) => (
          <CertificateCard
            key={certificate.id}
            certificate={certificate}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}
