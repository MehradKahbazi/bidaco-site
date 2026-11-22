import { X } from "lucide-react";

/**
 * Props accepted by the attribute form notice.
 */
type AttributeFormNoticeProps = {
  /** Message displayed to the user. */
  message: string;
  /** Dismisses the current message. */
  onDismiss: () => void;
};

/**
 * Displays a dismissible form feedback message.
 *
 * @param props - Message content and dismiss handler.
 * @returns The feedback message, or null when no message exists.
 */
export default function AttributeFormNotice({
  message,
  onDismiss,
}: AttributeFormNoticeProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      className="flex items-start justify-between gap-3 rounded-xl border border-[#dce8d6] bg-[#edf4e9] p-4 text-sm leading-7 text-[#315b3d]"
    >
      <span>{message}</span>
      <button type="button" onClick={onDismiss} aria-label="بستن پیام">
        <X size={18} />
      </button>
    </div>
  );
}
