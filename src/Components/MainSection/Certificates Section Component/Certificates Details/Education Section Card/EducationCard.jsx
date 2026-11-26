// Import React Hooks
import { useContext, useState } from "react";

// Import Dark Mode Context
import DarkMode from "../../../../../context/ContextDarkMode";

// Import Motion
import { motion } from "framer-motion";

// Import Education Data
import { education } from "../../../../../Data/Certificates Component/education";

// Import UI Components
import ViewCertificatesModal from "../../../../../UI/ViewCertificatesModal";
import CertificatesCardHeader from "../../../../../UI/CertificatesCardHeader";
import EducationCardDetails from "./EducationCardDetails";
import EducationCardInformation from "./EducationCardInformation";
import CertificatesCardDescription from "../../../../../UI/CertificatesCardDescription";
import CertificateCardButton from "../../../../../UI/CertificateCardButton";

export default function EducationCard() {
  // Get Dark Mode Context
  const { darkMode } = useContext(DarkMode);

  // State
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Education Card Styles
  const educationCardStyles = {
    card: `
      group
      relative
      z-0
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
      ${darkMode ? "border-red-400/30 bg-[#f8faff]" : "border-red-400/20  bg-[#110b0bc8]"}
    `,

    glow: `
      pointer-events-none
      absolute
      -right-15
      -top-15
      h-96
      w-96
      rounded-full
      bg-red-600/10
      blur-3xl
      transition-all
      duration-1000
      group-hover:bg-red-600/15
    `,

    content: `
      relative
      z-10
    `,
  };

  return (
    <section>
      <motion.div
        initial={{
          opacity: 0,
          y: 70,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
          amount: 0.2,
        }}
        transition={{
          duration: 1.5,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={educationCardStyles.card}
      >
        {/* Card Glow Effect */}
        <div className={educationCardStyles.glow} />

        {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
        {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

        {/* Education Card Content */}
        <div className={educationCardStyles.content}>
          {/* Education Card Header */}
          <CertificatesCardHeader titleIcon={"education"} badge={"education"} />

          {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
          {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

          {/* Education Degree & Field */}
          <EducationCardDetails
            degree={education.degree}
            field={education.field}
          />

          {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
          {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

          {/* Education Information */}
          <EducationCardInformation
            institution={education.institution}
            duration={education.duration}
            grade={education.grade}
          />

          {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
          {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

          {/* Education Description */}
          <CertificatesCardDescription description={education.description} />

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
      <ViewCertificatesModal
        certificate={{
          ...education.certificate,
          title: education.degree,
        }}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
}
