// Import Components
import ContentLeft from "./Content Left/ContentLeft";
import ContentRight from "./Content Right/ContentRight";

export default function ContainerProjects() {
  // Container Projects Styles
  const containerProjectsStyles = {
    container: `
      flex
      flex-col
      lg:flex-row
      xl:gap-x-11
      lg:gap-x-9
      sm:gap-y-14
      gap-y-10
    `,
  };

  return (
    <div className={containerProjectsStyles.container}>
      {/* Content Left => OK */}
      <ContentLeft />

      {/* ///////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////// */}

      {/* Content Right => OK */}
      <ContentRight />
    </div>
  );
}
