export default function ProjectImage({ image, title }) {
  // Project Image Styles
  const projectImageStyles = {
    image: `
      w-full
      h-full
      object-cover
      object-center
      transition-transform
      duration-1500
      group-hover:scale-110
    `,
  };

  return <img src={image} alt={title} className={projectImageStyles.image} />;
}
