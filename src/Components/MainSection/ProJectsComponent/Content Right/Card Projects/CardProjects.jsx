// Import React Hooks
import { useContext } from "react";

// Import Context Providers
import DarkMode from "../../../../../context/ContextDarkMode";
import ContextProjectsData from "../../../../../context/ContextProjectsData";

// Import Motion
import { AnimatePresence, motion } from "framer-motion";

// Import Components
import ProjectImage from "./ProjectImage";
import ProjectImageOverlay from "./ProjectImageOverlay";
import ProjectCategoryYearBadges from "./ProjectCategoryYearBadges";
import ProjectQuickActions from "./ProjectQuickActions";
import ProjectDecorativeElement from "./ProjectDecorativeElement";
import ProjectCardTitle from "./ProjectCardTitle";
import ProjectCardDescription from "./ProjectCardDescription";
import ProjectCardTags from "./ProjectCardTags";

export default function CardProjects() {
  // Get Dark Mode Context
  const { darkMode } = useContext(DarkMode);

  // Get Projects Data
  const { CopyProjectsData } = useContext(ContextProjectsData);

  // Projects Styles
  const projectsStyles = {
    grid: `
    Projects
    grid
    grid-cols-1
    sm:grid-cols-2
    xl:grid-cols-3
    gap-x-5
    lg:gap-x-6
    gap-y-8
    items-stretch
    mx-auto
    w-full
  `,

    card: `
    group
    relative
    flex
    flex-col
    h-full
    min-w-0
    rounded-3xl
    glass-card
    overflow-hidden
    hover:scale-[1.01]
    transition-all
    duration-1000
    hover:-translate-y-2
    shadow-lg
    hover:shadow-2xl
    ${
      darkMode
        ? "carLight shadow-red-400/20 hover:shadow-red-600/20"
        : "cardDark shadow-red-400/30 hover:shadow-red-500/35"
    }
  `,

    imageContainer: `
    relative
    w-full
    aspect-[16/10]
    shrink-0
    overflow-hidden
  `,

    info: `
    relative
    flex
    flex-col
    flex-1
    min-w-0
    p-4
    lg:p-5
  `,

    bottomGradient: `
    absolute
    bottom-0
    left-0
    right-0
    h-1.5
    bg-gradient-to-r
    from-red-500
    via-primary/45
    to-red-500
    transform
    scale-x-0
    group-hover:scale-x-100
    transition-transform
    duration-1500
  `,
  };

  return (
    <section className="overflow-hidden" id="projects">
      {/* Projects Grid */}
      <div className={projectsStyles.grid}>
        <AnimatePresence>
          {CopyProjectsData.map((project) => (
            <motion.div
              layout
              initial={{ transform: "scale(0)" }}
              animate={{ transform: "scale(1)" }}
              transition={{
                type: "spring",
                damping: 7,
                stiffness: 10,
              }}
              key={project.id}
              className={projectsStyles.card}
              style={{
                animationDelay: `${project.id * 0.1}s`,
              }}
            >
              {/* Project Image */}
              <div className={projectsStyles.imageContainer}>
                <ProjectImage image={project.image} title={project.title} />

                {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
                {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

                {/* Project Image Overlay */}
                <ProjectImageOverlay />

                {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
                {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

                {/* Category & Year Badges */}
                <ProjectCategoryYearBadges
                  category={project.category}
                  year={project.year}
                />

                {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
                {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

                {/* Quick Actions */}
                <ProjectQuickActions
                  liveUrl={project.liveUrl}
                  githubUrl={project.githubUrl}
                />
              </div>

              {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
              {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

              {/* Project Info */}
              <div className={projectsStyles.info}>
                {/* Decorative Element */}
                <ProjectDecorativeElement />

                {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
                {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

                {/* Project Title */}
                <ProjectCardTitle title={project.title} />

                {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
                {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

                {/* Project Description */}
                <ProjectCardDescription description={project.description} />

                {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
                {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

                {/* Project Tags */}
                <ProjectCardTags tags={project.tags} />
              </div>

              {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
              {/* +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}

              {/* Bottom Gradient Accent */}
              <div className={projectsStyles.bottomGradient} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
