import { Plus, X } from "lucide-react";
import { ATTRIBUTE_INPUT_CLASS } from "./attribute-form.styles";

/**
 * Props accepted by the selectable values section.
 */
type AttributeValuesSectionProps = {
  /** Current selectable values. */
  values: string[];
  /** Value currently being entered. */
  newValue: string;
  /** Handles changes to the new value input. */
  onNewValueChange: (value: string) => void;
  /** Adds the current input to the selectable values. */
  onAddValue: () => void;
  /** Removes a selectable value. */
  onRemoveValue: (value: string) => void;
};

/**
 * Renders the editor for selectable attribute values.
 *
 * @param props - Current values and value management handlers.
 * @returns The selectable values section.
 */
export default function AttributeValuesSection({
  values,
  newValue,
  onNewValueChange,
  onAddValue,
  onRemoveValue,
}: AttributeValuesSectionProps) {
  return (
    <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
      <h2 className="mb-2 font-bold text-gray-800">مقادیر قابل انتخاب</h2>

      <p className="mb-5 text-sm leading-6 text-gray-500">
        گزینه‌هایی را تعریف کن که هنگام ثبت محصول قابل انتخاب باشند.
      </p>

      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          value={newValue}
          onChange={(event) => onNewValueChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              onAddValue();
            }
          }}
          placeholder="مثلاً سفید"
          className={ATTRIBUTE_INPUT_CLASS}
        />

        <button
          type="button"
          onClick={onAddValue}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#edf4e9] px-5 py-3 text-sm font-medium text-[#315b3d] transition hover:bg-[#e1ecd9]"
        >
          <Plus size={17} />
          افزودن مقدار
        </button>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {values.map((value) => (
          <span
            key={value}
            className="inline-flex items-center gap-2 rounded-lg border border-[#eae9e3] bg-[#fafbf8] px-3 py-2 text-sm text-gray-700"
          >
            {value}
            <button
              type="button"
              onClick={() => onRemoveValue(value)}
              aria-label={`حذف ${value}`}
              className="text-gray-400 transition hover:text-red-500"
            >
              <X size={15} />
            </button>
          </span>
        ))}

        {values.length === 0 && (
          <p className="w-full rounded-xl border border-dashed border-[#eae9e3] py-8 text-center text-xs text-gray-400">
            هنوز مقداری تعریف نشده است.
          </p>
        )}
      </div>

      <p className="mt-4 text-xs text-gray-400">
        تعداد مقادیر: {values.length.toLocaleString("fa-IR")}
      </p>
    </section>
  );
}
