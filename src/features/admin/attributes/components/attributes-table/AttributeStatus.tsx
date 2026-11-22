import type { MockAdminAttribute } from "../../types/attribute.mock.types";

/**
 * Props accepted by the boolean label component.
 */
type BooleanLabelProps = {
  /** Boolean value represented by the label. */
  value: boolean;
};

/**
 * Displays a compact Persian label for a boolean value.
 *
 * @param props - Boolean value to display.
 * @returns A positive or negative text label.
 */
export function BooleanLabel({ value }: BooleanLabelProps) {
  return (
    <span className={`text-xs ${value ? "text-[#315b3d]" : "text-gray-400"}`}>
      {value ? "بله" : "خیر"}
    </span>
  );
}

/**
 * Props accepted by the attribute status badge.
 */
type StatusBadgeProps = {
  /** Current status of the attribute. */
  status: MockAdminAttribute["status"];
};

/**
 * Renders a visual badge representing an attribute status.
 *
 * @param props - Attribute status.
 * @returns An active or inactive status badge.
 */
export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs ${
        status === "active"
          ? "bg-[#edf4e9] text-[#315b3d]"
          : "bg-gray-100 text-gray-500"
      }`}
    >
      {status === "active" ? "فعال" : "غیرفعال"}
    </span>
  );
}

/**
 * Props accepted by a generic attribute information item.
 */
type InfoItemProps = {
  /** Description of the displayed information. */
  label: string;
  /** Value displayed below the label. */
  value: string;
};

/**
 * Renders a labeled information value for mobile attribute cards.
 *
 * @param props - Information label and value.
 * @returns A compact information item.
 */
export function InfoItem({ label, value }: InfoItemProps) {
  return (
    <div>
      <p className="text-gray-400">{label}</p>
      <p className="mt-1 font-medium text-gray-700">{value}</p>
    </div>
  );
}
