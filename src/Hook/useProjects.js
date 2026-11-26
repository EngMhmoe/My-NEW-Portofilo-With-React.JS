// Import React Hooks
import { useContext } from "react";

// Import Context Provider
import ContextProjectsData from "../context/ContextProjectsData";


export default function useProjects() {
  // Get Projects Context
  const { Projects_Data, setCopyProjectsData } = useContext(ContextProjectsData);

  // All Projects Handler
  function AllProjects() {
    setCopyProjectsData(Projects_Data);
  }

  // Filter Projects Handler
  function FilterProjects(NameCardProject) {
    const filterProjects = Projects_Data.filter((project) => {
      return project.nameCard === NameCardProject;
    });

    setCopyProjectsData(filterProjects);
  }

  // Return
  return {
    AllProjects,
    FilterProjects,
  };
}
