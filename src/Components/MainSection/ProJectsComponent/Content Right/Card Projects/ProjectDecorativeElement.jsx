export default function ProjectDecorativeElement() {
  // Project Decorative Element Styles
  const projectDecorativeElementStyles = {
    element: `
      absolute
      top-0
      left-0
      right-0
      h-0.5
      bg-gradient-to-r
      from-orange-200/70
      via-red-800
      to-red-600/60
    `,
  };

  return <div className={projectDecorativeElementStyles.element} />;
}
