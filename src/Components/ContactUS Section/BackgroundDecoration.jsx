export default function BackgroundDecoration() {
  // Background Decoration Styles
  const backgroundDecorationStyles = `
    absolute
    top-0
    right-0
    w-100
    h-100
    bg-red-600/30
    rounded-full
    blur-3xl
    -translate-y-1/2
    translate-x-1/2
  `;

  return <div className={backgroundDecorationStyles} />;
}
