import { SlidersHorizontal } from "lucide-react";
import type { MockAttributeType } from "../../types/attribute.mock.types";

/**
 * Props accepted by the attribute preview component.
 */
type AttributePreviewProps = {
  /** Current attribute name. */
  name: string;
  /** Current attribute input type. */
  type: MockAttributeType;
  /** Current selectable values. */
  values: string[];
};

const TYPE_LABELS: Record<MockAttributeType, string> = {
  text: "متنی",
  number: "عددی",
  boolean: "بله / خیر",
  color: "رنگ",
  select: "انتخابی",
  multiselect: "چندانتخابی",
};

/**
 * Displays a live preview of the attribute being configured.
 *
 * @param props - Attribute values used to build the preview.
 * @returns The attribute preview section.
 */
export default function AttributePreview({
  name,
  type,
  values,
}: AttributePreviewProps) {
  return (
    <section className="rounded-2xl border border-[#eae9e3] bg-white p-5">
      <h2 className="mb-4 font-bold text-gray-800">پیش‌نمایش</h2>

      <div className="flex items-center gap-3">
        <span className="flex size-11 items-center justify-center rounded-xl bg-[#edf4e9] text-[#315b3d]">
          <SlidersHorizontal size={21} />
        </span>

        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-gray-800">
            {name || "نام ویژگی"}
          </p>
          <p className="mt-1 text-xs text-gray-400">{TYPE_LABELS[type]}</p>
        </div>
      </div>

      {(type === "select" || type === "multiselect" || type === "color") && (
        <div className="mt-4 flex flex-wrap gap-2">
          {values.slice(0, 5).map((value) => (
            <span
              key={value}
              className="rounded-lg bg-[#f6f6f1] px-2.5 py-1.5 text-xs text-gray-600"
            >
              {value}
            </span>
          ))}

          {values.length > 5 && (
            <span className="rounded-lg bg-[#f6f6f1] px-2.5 py-1.5 text-xs text-gray-500">
              +{values.length - 5}
            </span>
          )}
        </div>
      )}
    </section>
  );
}
