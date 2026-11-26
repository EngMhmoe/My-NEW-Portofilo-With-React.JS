// Import Icons
import { Eye, Github } from "lucide-react";

export default function ProjectQuickActions({ liveUrl, githubUrl }) {
  // Project Quick Actions Styles
  const projectQuickActionsStyles = {
    container: `
      absolute
      inset-0
      flex
      items-center
      justify-center
      gap-8
      opacity-0
      group-hover:opacity-100
      transition-all
      duration-1500
      bg-background/60
      backdrop-blur-md
      rounded-t-3xl
    `,

    liveDemoButton: `
      p-3.5
      rounded-full
      bg-gradient-to-t
      from-red-500
      via-fuchsia-800
      to-orange-400
      hover:scale-110
      transition-transform
      duration-1000
      shadow-lg
      shadow-red-900
      hover:shadow-red-800
    `,

    githubButton: `
      p-3.5
      rounded-full
      bg-gradient-to-t
      from-gray-950
      via-gray-700
      to-gray-300
      hover:scale-110
      transition-transform
      duration-1000
      shadow-lg
      shadow-blue-200/20
    `,
    liveDemoIcon: `
      w-7
      h-7
    `,

    githubIcon: `
      w-6.5
      h-6.5
    `,
  };

  return (
    <div className={projectQuickActionsStyles.container}>
      {/* Live Demo Button */}
      <a
        href={liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={projectQuickActionsStyles.liveDemoButton}
        title="Live Demo"
      >
        <Eye className={projectQuickActionsStyles.liveDemoIcon} />
      </a>

      {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
      {/* ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

      {/* GitHub Button */}
      <a
        href={githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={projectQuickActionsStyles.githubButton}
        title="Source Code"
      >
        <Github className={projectQuickActionsStyles.githubIcon} />
      </a>
    </div>
  );
}
