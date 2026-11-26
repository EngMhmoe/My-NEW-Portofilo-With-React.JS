// Import Translation
import { useTranslation } from "react-i18next";

export default function CertificateCardSkills({ skillsCard }) {
  // Get Translation
  const { t } = useTranslation();

  // Certificate Card Skills Styles
  const certificateCardSkillsStyles = {
    container: `
      mb-7
      flex
      flex-wrap
      gap-3
    `,

    skill: `
      rounded-lg
      border
      border-red-800/40
      px-3
      py-1.5
      text-sm
      font-medium
      text-red-400
      bg-red-600/10
      transition-all
      duration-1000
      hover:border-red-500/60
      hover:bg-red-700/20
      hover:text-red-500
    `,
  };

  return (
    <div className={certificateCardSkillsStyles.container}>
      {/* Certificate Skills */}
      {skillsCard.map((skill) => (
        <span key={skill} className={certificateCardSkillsStyles.skill}>
          {t(skill)}
        </span>
      ))}
    </div>
  );
}
