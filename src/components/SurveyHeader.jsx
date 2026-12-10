import { Film } from "lucide-react";

export default function SurveyHeader() {
  return (
    <header className="flex flex-col space-y-1.5 p-6 bg-gradient-to-r from-purple-700 to-indigo-600 text-white">
      <h1 className="text-2xl font-semibold tracking-tight flex items-center gap-2">
        <Film className="h-6 w-6" aria-hidden="true" />
        <span>Movie Survey</span>
      </h1>
    </header>
  );
}
