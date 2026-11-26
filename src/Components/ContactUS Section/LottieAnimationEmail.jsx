// Import Animation
import Lottie from "lottie-react";
import ContactAnimation from "/public/Animations/IMGContactUS/Contact us.json";

export default function LottieAnimationEmail() {
  // Email Animation Styles
  const animationStyles = `
    img
    xl:w-[360px]
    lg:w-[300px]
    md:w-[280px]
    lg:justify-self-center
    justify-self-end
    ms-auto
  `;

  return (
    <Lottie className={animationStyles} animationData={ContactAnimation} />
  );
}
