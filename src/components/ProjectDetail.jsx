import { useRef, useState } from "react";

export default function ProjectDetail({ project, handleDelete }) {
  const inputRef = useRef(null);
  const [tasks, setTasks] = useState([]);
  const formattedDate = new Date(project.date).toLocaleDateString("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  function handleAddTask() {
    if (!inputRef.current.value) return;
    const enteredTask = { id: Date.now(), input: inputRef.current.value };
    setTasks([...tasks, enteredTask]);
    inputRef.current.value = "";
  }
  function handleDeleTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  if (!project) return;
  return (
    <>
      <div className="flex w-[35rem] flex-col ms-4 py-20">
        <div className="flex justify-between items-center">
          <h2 className="text-3xl text-stone-800">{project.title}</h2>
          <button
            onClick={() => handleDelete(project.id)}
            className="text-lg text-stone-800 hover:text-stone-950 cursor-pointer"
          >
            Delete
          </button>
        </div>
        <div className="my-1 text-sm text-stone-400">
          <p>{formattedDate}</p>
        </div>
        <div>
          <p className="text-lg my-3">{project.description}</p>
        </div>
        <div className="bg-stone-200 w-full h-[0.16rem] my-2"></div>
        <div className="my-2">
          <h3 className="text-2xl text-stone-900 my-3">Tasks</h3>
          <div className="flex flex-col gap-3">
            <div className="flex gap-3">
              <input
                ref={inputRef}
                className="w-80 p-1 border-b-2 rounded-sm border-stone-300 bg-stone-200 text-stone-600 focus:outline-none focus:border-stone-600"
                type="text"
              />
              <button
                onClick={handleAddTask}
                className="text-lg text-stone-700 hover:text-stone-900 cursor-pointer"
              >
                Add Task
              </button>
            </div>
            <ul className="flex flex-col gap-2">
              {tasks[0] ? (
                tasks.map((task) => (
                  <li
                    className="flex w-md justify-between text-stone-600 bg-stone-200 p-2 rounded-md"
                    key={task.id}
                  >
                    {task.input}{" "}
                    <span
                      onClick={() => handleDeleTask(task.id)}
                      className="text-stone-800 hover:text-red-600 cursor-pointer"
                    >
                      Clear
                    </span>
                  </li>
                ))
              ) : (
                <li className="ps-1">
                  This project does not have any tasks yet.
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
