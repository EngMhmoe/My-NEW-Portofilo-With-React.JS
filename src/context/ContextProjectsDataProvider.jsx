// Import React Hooks
import { useState } from "react";

// Import Projects Data Context
import ContextProjectsData from "./ContextProjectsData";

// Import Projects Data
import { Projects_Data } from "../Data/Projects Component/projects_Data";

export default function ContextProjectsDataProvider({ children }) {
  // Projects Data State
  const [ProjectsData, setProjectsData] = useState(Projects_Data);

  // Copy Projects Data State
  const [CopyProjectsData, setCopyProjectsData] = useState(Projects_Data);

  // Context Provider
  return (
    <ContextProjectsData.Provider
      value={{
        Projects_Data: ProjectsData,
        setProjectsData: setProjectsData,
        CopyProjectsData: CopyProjectsData,
        setCopyProjectsData: setCopyProjectsData,
      }}
    >
      {children}
    </ContextProjectsData.Provider>
  );
}
