export default function InputField({
  label,
  id,
  type = "text",
  value,
  onChange,
}) {
  const classes =
    "w-full p-1 border-b-2 rounded-sm border-stone-300 bg-stone-200 text-stone-600 focus:outline-none focus:border-stone-600";

  return (
    <div className="flex flex-col gap-1">
      <label
        className="text-sm font-bold uppercase text-stone-500"
        htmlFor={id}
      >
        {label}
      </label>
      {type === "textarea" ? (
        <textarea
          id={id}
          value={value}
          onChange={onChange}
          className={classes}
        />
      ) : (
        <input
          type={type}
          id={id}
          value={value}
          onChange={onChange}
          className={classes}
        />
      )}
    </div>
  );
}
