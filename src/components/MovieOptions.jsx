export default function MovieOptions({
  movies,
  selectedMovie,
  error = "",
  onChange,
}) {
  const containerErrorClass = error
    ? "border border-red-500 rounded-md p-3"
    : "";

  return (
    <div className="space-y-3">
      <span className="block text-sm font-medium leading-none text-slate-900">
        เลือกหนังที่คุณชอบ{" "}
        <span className="text-red-500" aria-hidden="true">
          *
        </span>
      </span>

      <div
        role="radiogroup"
        aria-label="เลือกหนังที่คุณชอบ"
        className={`grid gap-2 ${containerErrorClass}`}
      >
        {movies.map((movie) => {
          const isSelected = selectedMovie === movie.title;

          return (
            <label
              key={movie.title}
              htmlFor={movie.title}
              className="flex items-start space-x-2.5 rounded-md p-2 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <input
                id={movie.title}
                type="radio"
                name="movie"
                value={movie.title}
                checked={isSelected}
                onChange={onChange}
                className="mt-1 h-4 w-4 shrink-0 accent-slate-900 cursor-pointer"
              />
              <div className="leading-snug">
                <span className="block text-sm font-medium text-slate-900">
                  {movie.title} ({movie.year})
                </span>
                <p className="text-sm text-slate-500">
                  Director: {movie.director}
                </p>
              </div>
            </label>
          );
        })}
      </div>

      {error && (
        <p className="text-sm text-red-500 mt-1" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
