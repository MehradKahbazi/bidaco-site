import { AlertCircle, CheckCircle2, X } from "lucide-react";

interface CategoryNoticeProps {
  type: "success" | "error";
  message: string;
  onDismiss: () => void;
}

/**
 * Displays a dismissible success or error notification.
 */
export default function CategoryNotice({
  type,
  message,
  onDismiss,
}: CategoryNoticeProps) {
  const isSuccess = type === "success";

  return (
    <div
      role={isSuccess ? "status" : "alert"}
      className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm ${
        isSuccess
          ? "border-[#dce8d6] bg-[#edf4e9] text-[#315b3d]"
          : "border-red-200 bg-red-50 text-red-600"
      }`}
    >
      <div className="flex min-w-0 items-center gap-2">
        {isSuccess ? (
          <CheckCircle2 size={18} className="shrink-0" />
        ) : (
          <AlertCircle size={18} className="shrink-0" />
        )}

        <span>{message}</span>
      </div>

      <button
        type="button"
        onClick={onDismiss}
        aria-label="بستن پیام"
        className="shrink-0"
      >
        <X size={17} />
      </button>
    </div>
  );
}
