import { useState } from "react";
import "./App.css";
import NewProject from "./components/NewProject";
import NoProject from "./components/NoProject";
import SideBar from "./components/SideBar";
import ProjectDetail from "./components/ProjectDetail";

function App() {
  const [selectedProject, setSelectedProject] = useState({
    selectedProjectId: undefined,
    projects: [],
  });

  function handleStartProject() {
    setSelectedProject((prevState) => {
      return { ...prevState, selectedProjectId: null };
    });
  }
  function onSelectProject(id) {
    setSelectedProject((prevState) => {
      return { ...prevState, selectedProjectId: id };
    });
  }
  function handleDelete(id) {
    setSelectedProject((prevState) => {
      return {
        ...prevState,
        projects: prevState.projects.filter((p) => p.id !== id),
        selectedProjectId: undefined,
      };
    });
  }
  function handleAddProject(projectValue) {
    setSelectedProject((prevState) => {
      return {
        ...prevState,
        projects: [...prevState.projects, projectValue],
      };
    });
  }
  function handleCancel() {
    setSelectedProject((prevState) => {
      return { ...prevState, selectedProjectId: undefined };
    });
  }

  return (
    <>
      <main className="flex h-screen py-8 gap-8">
        <SideBar
          selectedProject={selectedProject}
          onSelectProject={onSelectProject}
          handleStartProject={handleStartProject}
          handleDelete={handleDelete}
        />
        {selectedProject.selectedProjectId === null && (
          <NewProject
            handleAddProject={handleAddProject}
            handleCancel={handleCancel}
          />
        )}
        {selectedProject.selectedProjectId === undefined && (
          <NoProject handleStartProject={handleStartProject} />
        )}
        {selectedProject.selectedProjectId !== null &&
          selectedProject.selectedProjectId !== undefined && (
            <ProjectDetail
              project={selectedProject.projects.find(
                (p) => p.id === selectedProject.selectedProjectId
              )}
              handleDelete={handleDelete}
            />
          )}
      </main>
    </>
  );
}

export default App;
