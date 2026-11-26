export default function ProjectImageOverlay() {
  // Project Image Overlay Styles
  const projectImageOverlayStyles = {
    overlay: `
      absolute
      inset-0
      bg-gradient-to-t
      from-card
      via-card/50
      to-white/15
      group-hover:to-transparent
      opacity-80
    `,
  };

  return <div className={projectImageOverlayStyles.overlay} />;
}
