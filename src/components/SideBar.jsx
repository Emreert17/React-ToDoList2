import Button from "./Button";
import { FaMinus } from "react-icons/fa";

export default function SideBar({
  handleStartProject,
  onSelectProject,
  selectedProject,
  handleDelete,
}) {
  return (
    <>
      <aside className="w-1/4 text-white bg-black rounded-tr-lg px-12 py-16 h-screen my-5 flex flex-col gap-5">
        <h2 className="text-2xl text-stone-300">YOUR PROJECTS</h2>
        <div>
          <Button handleStartProject={handleStartProject}>+ Add Project</Button>
        </div>
        <ul className="flex flex-col gap-4">
          {selectedProject.projects.map((project) => (
            <li
              className="flex justify-between items-center text-stone-400 bg-stone-800 p-1 hover:bg-stone-700"
              key={project.id}
              onClick={() => onSelectProject(project.id)}
            >
              {project.title}
              <span
                onClick={(e) => {
                  e.stopPropagation();
                  handleDelete(project.id);
                }}
                className="pe-1 hover:text-red-800"
              >
                <FaMinus />
              </span>
            </li>
          ))}
        </ul>
      </aside>
    </>
  );
}
