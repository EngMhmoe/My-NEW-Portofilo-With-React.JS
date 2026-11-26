// Import Components
import ButtonFilters from "./ButtonFilters";

export default function ContentLeft() {
  // Content Left Styles
  const contentLeftStyles = {
    container: `
      btn-filters
      flex
      flex-row
      justify-center
      flex-wrap
      lg:flex-col
      lg:justify-start
      gap-6
      w-fit
    `,
  };

  return (
    <div className={contentLeftStyles.container}>
      {/* Button Filters => OK */}
      <ButtonFilters />
    </div>
  );
}
