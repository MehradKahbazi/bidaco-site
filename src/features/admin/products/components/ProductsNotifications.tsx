import { X } from "lucide-react";

interface ProductsNotificationsProps {
  notice: string;
  error: string;
  onDismissNotice: () => void;
  onDismissError: () => void;
}

/**
 * Renders success and error notifications for product management.
 *
 * @param props - Notification messages and dismissal handlers.
 * @returns Product management notifications.
 */
export default function ProductsNotifications({
  notice,
  error,
  onDismissNotice,
  onDismissError,
}: ProductsNotificationsProps) {
  if (!notice && !error) {
    return null;
  }

  return (
    <div className="space-y-3">
      {notice && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 rounded-xl border border-green-100 bg-green-50 px-4 py-3 text-sm text-green-800"
        >
          <span>{notice}</span>

          <button
            type="button"
            onClick={onDismissNotice}
            aria-label="بستن پیام"
          >
            <X size={17} />
          </button>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="flex items-start justify-between gap-3 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm leading-7 text-red-700"
        >
          <span>{error}</span>

          <button
            type="button"
            onClick={onDismissError}
            aria-label="بستن پیام خطا"
            className="mt-1 shrink-0"
          >
            <X size={17} />
          </button>
        </div>
      )}
    </div>
  );
}
