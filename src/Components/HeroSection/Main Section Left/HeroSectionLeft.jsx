// Import Data
import { myPerson } from "../../../Data/HerSection Component/myPerson";

// Import UI Components
import MyImage from "./MyImage";
import Available from "./Available";
import MyDetails from "./MyDetails";
import SocialMediaLinks from "./SocialMediaLinks";
import DownloadCV from "./DownloadCV";

export default function MainSectionLeft() {
  // Main Section Left Styles
  const mainSectionLeftStyles = {
    container: "flex flex-col gap-8",

    socialMedia: `
      SoshaleMedia
      flex flex-wrap flex-row
      gap-15
      items-center
    `,
  };

  return (
    <div className={mainSectionLeftStyles.container}>
      {/* My Image => OK */}
      <MyImage Image={myPerson.img} />

      {/* ///////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////// */}

      {/* Available For Work => OK */}
      <Available Available={myPerson.Available} />

      {/* ///////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////// */}

      {/* My Details => OK */}
      <MyDetails {...myPerson} />

      {/* ///////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////// */}
      {/* ///////////////////////////////////////////////////////////////////////// */}

      {/* Social Media Section => OK */}
      <div className={mainSectionLeftStyles.socialMedia}>
        {/* Social Media Links */}
        <SocialMediaLinks />

        {/* +++++++++++++++++++++++++++++++++++++++++++++++++++ */}
        {/* +++++++++++++++++++++++++++++++++++++++++++++++++++ */}

        {/* Download CV */}
        <DownloadCV />
      </div>
    </div>
  );
}
