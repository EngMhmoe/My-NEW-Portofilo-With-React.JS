export default function ServiceCardCorner() {
  // Service Card Corner Styles
  const serviceCardCornerStyles = `
    absolute
    top-4
    right-4
    w-30
    h-30
    border-t-2
    border-r-2
    border-border/55
    rounded-tr-3xl
    opacity-70
    group-hover:opacity-100
    border-orange-600/70
    group-hover:border-orange-600/90
    transition-all
    duration-1000
  `;

  return <div className={serviceCardCornerStyles} />;
}
