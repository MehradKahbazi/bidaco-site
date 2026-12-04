import type { LucideIcon } from "lucide-react";

/**
 * Displays one labeled information field with an icon.
 *
 * @param props - Icon, label, value, and optional text direction.
 * @returns Information row.
 */
export default function BulkOrderRequestInfoItem({
  icon: Icon,
  label,
  value,
  direction,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  direction?: "ltr" | "rtl";
}) {
  return (
    <div className="flex min-w-0 items-start gap-3">
      <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#f7f8f5] text-[#78936e]">
        <Icon size={17} />
      </div>

      <div className="min-w-0">
        <p className="text-xs text-gray-400">{label}</p>
        <p
          dir={direction}
          className="mt-1 break-words text-sm font-medium text-gray-700"
        >
          {value}
        </p>
      </div>
    </div>
  );
}
