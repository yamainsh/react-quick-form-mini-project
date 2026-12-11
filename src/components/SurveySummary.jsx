import { CircleCheckBig, RefreshCw } from "lucide-react";

export default function SurveySummary({ formData, onRestart }) {
  const hasComment = formData.comment.trim().length > 0;

  return (
    <div className="p-6 space-y-6">
      <div className="rounded-lg bg-green-50 p-4 border border-green-200">
        <h2 className="text-lg font-medium text-green-800 flex items-center gap-2 mb-4">
          <CircleCheckBig
            className="h-5 w-5 text-green-600 shrink-0"
            aria-hidden="true"
          />
          <span>ส่งแบบสำรวจสำเร็จ!</span>
        </h2>

        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-1">
            <span className="text-sm font-medium text-gray-500">ชื่อ:</span>
            <span className="text-sm text-slate-900 col-span-2 wrap-break-word">
              {formData.name}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1">
            <span className="text-sm font-medium text-gray-500">อีเมล:</span>
            <span className="text-sm text-slate-900 col-span-2 wrap-break-word">
              {formData.email}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1">
            <span className="text-sm font-medium text-gray-500">
              หนังที่เลือก:
            </span>
            <span className="text-sm font-medium text-purple-700 col-span-2">
              {formData.movie}
            </span>
          </div>
        </div>

        {hasComment && (
          <div className="mt-4 pt-4 border-t border-green-200">
            <p className="text-sm font-medium text-gray-500 mb-2">
              ความคิดเห็น:
            </p>
            <p className="text-sm bg-gray-50 p-3 rounded-md text-slate-800 whitespace-pre-wrap wrap-break-word">
              {formData.comment}
            </p>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={onRestart}
        className="inline-flex items-center justify-center gap-2 rounded-md bg-slate-900 text-white hover:bg-slate-800 h-10 px-4 py-2 w-full text-sm font-medium transition-colors cursor-pointer"
      >
        <RefreshCw className="h-4 w-4" aria-hidden="true" />
        <span>ทำแบบสำรวจใหม่</span>
      </button>
    </div>
  );
}
