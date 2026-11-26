// Import Icons
import { Code, Palette, Smartphone, Globe, Zap, Layers } from "lucide-react";

export default function ServiceCardIcon({ Service }) {
  // Get Service Icon
  const ServiceIcon =
    Service.title === "Frontend Development"
      ? Code
      : Service.title === "Responsive Web Design"
        ? Palette
        : Service.title === "Landing Pages"
          ? Globe
          : Service.title === "Design to Code"
            ? Layers
            : Service.title === "Web Application Development"
              ? Zap
              : Service.title === "Interactive UI"
                ? Smartphone
                : null;

  // Service Card Icon Styles
  const serviceCardIconStyles = {
    container: `
      inline-flex
      items-center
      justify-center
      w-15
      h-15
      mb-6
      sm:rounded-full
      rounded-2xl
      border
      border-red-500/10
      bg-red-500/15
      shadow-xl
      shadow-red-500/15
      transition-all
      duration-2000
      group-hover:bg-red-800
      sm:group-hover:rounded-2xl
      group-hover:rounded-full
      group-hover:scale-110
    `,
    icon: `
      w-9
      h-9
      text-red-400
      duration-1000
      group-hover:text-blue-100
    `,
  };

  return (
    <div className={serviceCardIconStyles.container}>
      {ServiceIcon && <ServiceIcon className={serviceCardIconStyles.icon} />}
    </div>
  );
}
