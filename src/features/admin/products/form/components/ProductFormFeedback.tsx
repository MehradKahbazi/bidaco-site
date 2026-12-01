"use client";

import { X } from "lucide-react";

/**
 * Defines the properties required by ProductFormFeedback.
 */
interface ProductFormFeedbackProps {
  /** Current form error message. */
  error: string;

  /** Current form success message. */
  success: string;

  /** Callback invoked when the error message is dismissed. */
  onDismissError: () => void;
}

/**
 * Renders validation errors and successful submission feedback.
 *
 * @param props - Error and success messages with the error dismissal callback.
 * @returns Form feedback messages or null when no message exists.
 */
export default function ProductFormFeedback({
  error,
  success,
  onDismissError,
}: ProductFormFeedbackProps) {
  if (!error && !success) {
    return null;
  }

  return (
    <div className="space-y-3">
      {error && (
        <div
          role="alert"
          className="flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-7 text-red-700"
        >
          <span>{error}</span>

          <button
            type="button"
            onClick={onDismissError}
            aria-label="بستن پیام"
            className="shrink-0 rounded-lg p-1 transition-colors hover:bg-red-100"
          >
            <X size={18} />
          </button>
        </div>
      )}

      {success && (
        <div
          role="status"
          className="rounded-xl border border-[#dce8d6] bg-[#edf4e9] p-4 text-sm text-[#315b3d]"
        >
          {success}
        </div>
      )}
    </div>
  );
}
