import type { LucideIcon } from "lucide-react";

/**
 * Displays one payment evidence information field.
 *
 * @param props - Icon, label, value, and optional text direction.
 * @returns Evidence information row.
 */
export default function BulkOrderEvidenceInfo({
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
    <div className="flex min-w-0 items-start gap-2">
      <Icon size={15} className="mt-0.5 shrink-0 text-gray-400" />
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
