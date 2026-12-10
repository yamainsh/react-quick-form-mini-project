import { RefreshCw, Send } from "lucide-react";
import MovieList from "./MovieList";
import TextAreaField from "./TextAreaField";
import TextField from "./TextField";

export default function SurveyForm({
  formData,
  errors,
  movies,
  onFieldChange,
  onReset,
  onSubmit,
}) {
  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="p-6 space-y-6 pt-6">
        <TextField
          id="name"
          name="name"
          label="ชื่อ"
          value={formData.name}
          placeholder="กรุณากรอกชื่อของคุณ"
          required
          error={errors.name}
          onChange={onFieldChange}
        />

        <TextField
          id="email"
          name="email"
          label="อีเมล"
          value={formData.email}
          placeholder="example@email.com"
          required
          error={errors.email}
          onChange={onFieldChange}
        />

        <MovieList
          movies={movies}
          selectedMovie={formData.movie}
          error={errors.movie}
          onChange={onFieldChange}
        />

        <TextAreaField
          id="comment"
          name="comment"
          label="ความคิดเห็นเกี่ยวกับหนัง"
          value={formData.comment}
          placeholder="พิมพ์ความคิดเห็นของคุณที่นี่..."
          rows={4}
          onChange={onFieldChange}
        />
      </div>

      <div className="flex items-center justify-between border-t border-slate-200 p-6 pt-4">
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white hover:bg-slate-100 text-slate-900 h-10 px-4 py-2 text-sm font-medium transition-colors cursor-pointer"
        >
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          <span>รีเซ็ต</span>
        </button>

        <button
          type="submit"
          className="inline-flex items-center gap-1.5 rounded-md bg-gradient-to-r from-purple-700 to-indigo-600 hover:opacity-95 text-white h-10 px-4 py-2 text-sm font-medium transition-opacity cursor-pointer"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>ส่งแบบสำรวจ</span>
        </button>
      </div>
    </form>
  );
}
