import {
  ATTRIBUTE_INPUT_CLASS,
  ATTRIBUTE_LABEL_CLASS,
} from "./attribute-form.styles";

/**
 * Props accepted by the attribute settings section.
 */
type AttributeSettingsSectionProps = {
  /** Whether the attribute is available in product filters. */
  isFilterable: boolean;

  /** Current attribute status. */
  status: "active" | "inactive";

  /** Handles changes to the filterable setting. */
  onFilterableChange: (checked: boolean) => void;

  /** Handles changes to the attribute status. */
  onStatusChange: (status: "active" | "inactive") => void;
};

/**
 * Renders the filter and status settings of an attribute.
 *
 * @param props - Current settings and their change handlers.
 * @returns The attribute settings section.
 */
export default function AttributeSettingsSection({
  isFilterable,
  status,
  onFilterableChange,
  onStatusChange,
}: AttributeSettingsSectionProps) {
  return (
    <section className="rounded-2xl border border-[#eae9e3] bg-white p-5">
      <h2 className="mb-5 font-bold text-gray-800">تنظیمات ویژگی</h2>

      <div className="space-y-5">
        <label className="flex cursor-pointer items-start justify-between gap-4">
          <span className="min-w-0">
            <span className="block text-sm font-medium text-gray-700">
              قابل استفاده در فیلتر
            </span>
            <span className="mt-1 block text-xs leading-6 text-gray-400">
              این ویژگی در فیلترهای صفحه محصولات نمایش داده شود.
            </span>
          </span>

          <input
            type="checkbox"
            checked={isFilterable}
            onChange={(event) => onFilterableChange(event.target.checked)}
            className="mt-1 size-4 shrink-0 cursor-pointer accent-[#123f35]"
          />
        </label>

        <div className="border-t border-[#f0f0eb]" />

        <div>
          <label htmlFor="status" className={ATTRIBUTE_LABEL_CLASS}>
            وضعیت
          </label>

          <select
            id="status"
            value={status}
            onChange={(event) =>
              onStatusChange(event.target.value as "active" | "inactive")
            }
            className={ATTRIBUTE_INPUT_CLASS}
          >
            <option value="active">فعال</option>
            <option value="inactive">غیرفعال</option>
          </select>
        </div>
      </div>
    </section>
  );
}
