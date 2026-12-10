export default function TextField({
  id,
  name,
  label,
  value,
  placeholder,
  required = false,
  error = "",
  onChange,
}) {
  const inputBorderClass = error
    ? "border-red-500 focus-visible:ring-red-500"
    : "border-slate-200 focus-visible:ring-slate-950";

  return (
    <div className="space-y-2">
      <label
        htmlFor={id}
        className="block text-sm font-medium leading-none text-slate-900"
      >
        {label}{" "}
        {required && (
          <span className="text-red-500" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <input
        id={id}
        name={name}
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        className={`flex h-10 w-full rounded-md border bg-white px-3 py-2 text-base md:text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 transition-colors ${inputBorderClass}`}
      />
      {error && (
        <p className="text-sm text-red-500 mt-1" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
