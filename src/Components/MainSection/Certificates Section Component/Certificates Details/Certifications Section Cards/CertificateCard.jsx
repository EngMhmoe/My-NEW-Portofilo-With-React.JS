// Import React Hooks
import { useContext, useState } from "react";

// Import Dark Mode Context
import DarkMode from "../../../../../context/ContextDarkMode";

// Import Motion
import { motion } from "framer-motion";

// Import UI Components
import CertificatesCardHeader from "../../../../../UI/CertificatesCardHeader";
import CertificateCardDetails from "./CertificateCardDetails";
import CertificatesCardDescription from "../../../../../UI/CertificatesCardDescription";
import CertificateCardSkills from "./CertificateCardSkills";
import CertificateCardButton from "../../../../../UI/CertificateCardButton";
import CertificateModal from "../../../../../UI/ViewCertificatesModal";

export default function CertificateCard({ certificate, index }) {
  // Get Dark Mode Context
  const { darkMode } = useContext(DarkMode);

  // State
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Certificate Card Styles
  const certificateCardStyles = {
    card: `
  group
  relative
  z-0
  flex
  h-full
  flex-col
  overflow-hidden
  rounded-4xl
  border-2
  md:p-8
  p-6
  transition-all
  duration-1000
  hover:-translate-y-5
  hover:border-red-500/40
  hover:shadow-[0_30px_60px_rgba(220,20,60,0.15)]
  ${darkMode ? "border-red-400/30 bg-[#f8faff]" : "border-red-400/20 bg-[#110b0bc8]"}
`,

    glow: `
      pointer-events-none
      absolute
      -right-20
      -top-20
      h-52
      w-52
      rounded-full
      bg-red-600/15
      blur-3xl
      transition-all
      duration-1000
      group-hover:bg-red-600/25
    `,

    content: `
      relative
      z-2
      flex
      h-full
      flex-col
    `,
  };

  return (
    <section>
      {/* Certificate Card */}
      <motion.div
        initial={{
          opacity: 0,
          y: 70,
          scale: 0.97,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        viewport={{
          once: true,
          amount: 0.15,
        }}
        transition={{
          duration: 1.5,
          delay: index * 0.12,
          ease: [0.22, 1, 0.36, 1],
        }}
        whileHover={{
          y: -8,
        }}
        className={certificateCardStyles.card}
      >
        {/* Card Glow Effect */}
        <div className={certificateCardStyles.glow} />

        {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
        {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

        {/* Certificate Card Content */}
        <div className={certificateCardStyles.content}>
          {/* Certificate Card Header */}
          <CertificatesCardHeader
            titleIcon={"certifications"}
            badge={certificate.date}
          />

          {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
          {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

          {/* Certificate Card Details */}
          <CertificateCardDetails
            titleCard={certificate.title}
            organizationCard={certificate.organization}
          />

          {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
          {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

          {/* Certificate Description */}
          <CertificatesCardDescription description={certificate.description} />

          {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
          {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

          {/* Certificate Skills */}
          <CertificateCardSkills skillsCard={certificate.skills} />

          {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
          {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

          {/* View Certificate Button */}
          <CertificateCardButton setIsModalOpen={setIsModalOpen} />
        </div>
      </motion.div>

      {/* ///////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* Certificate Modal */}
      <CertificateModal
        certificate={certificate}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
}
