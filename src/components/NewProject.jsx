import { useState } from "react";
import InputField from "./InputField";

export default function NewProject({ handleAddProject, handleCancel }) {
  const [valueTitle, setValueTitle] = useState("");
  const [valueDescription, setValueDescription] = useState("");
  const [valueDate, setValueDate] = useState("");
  const [error, setError] = useState("");

  function handleAddNewProject() {
    if (!valueTitle || !valueDescription || !valueDate) {
      setError("Please fill all the places!");
      return;
    }

    const newProjectValues = {
      id: Date.now(),
      title: valueTitle,
      description: valueDescription,
      date: valueDate,
    };

    handleAddProject(newProjectValues);

    setValueTitle("");
    setValueDescription("");
    setValueDate("");
    setError("");
  }

  return (
    <div className="flex flex-col gap-3 w-[35rem] mt-25">
      <div className="flex justify-end gap-3">
        <button
          onClick={handleCancel}
          className="text-stone-800 hover:text-stone-950"
        >
          Cancel
        </button>
        <button
          onClick={handleAddNewProject}
          className="px-6 py-2 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-950"
        >
          Save
        </button>
      </div>

      <InputField
        label="Title"
        id="title"
        value={valueTitle}
        onChange={(e) => setValueTitle(e.target.value)}
      />
      <InputField
        label="Description"
        id="description"
        type="textarea"
        value={valueDescription}
        onChange={(e) => setValueDescription(e.target.value)}
      />
      <InputField
        label="Due Date"
        id="date"
        type="date"
        value={valueDate}
        onChange={(e) => setValueDate(e.target.value)}
      />
      {error && <p className="mt-1 text-lg text-red-600">{error}</p>}
    </div>
  );
}
