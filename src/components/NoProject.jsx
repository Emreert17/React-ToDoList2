import Button from "./Button";

export default function NoProject({ handleStartProject }) {
  return (
    <>
      <div className="flex flex-col gap-2 text-center py-40 w-3/5">
        <img
          className="w-16 h-16 object-contain mx-auto"
          src="/no-projects.png"
          alt=""
        />
        <h2 className="text-xl font-bold text-stone-700 my-2">
          No Project Selected
        </h2>
        <p className="text-stone-600 mb-4">
          Select a project or get started with a new one
        </p>
        <div>
          <Button handleStartProject={handleStartProject}>
            Create new project
          </Button>
        </div>
      </div>
    </>
  );
}
