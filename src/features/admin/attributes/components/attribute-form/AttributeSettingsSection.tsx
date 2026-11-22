import {
  ATTRIBUTE_INPUT_CLASS,
  ATTRIBUTE_LABEL_CLASS,
} from "./attribute-form.styles";

/**
 * Props accepted by an individual toggle field.
 */
type ToggleFieldProps = {
  /** Title displayed beside the toggle. */
  title: string;
  /** Additional explanation for the toggle. */
  description: string;
  /** Current checked state. */
  checked: boolean;
  /** Handles changes to the checked state. */
  onChange: (checked: boolean) => void;
};

/**
 * Renders a labeled checkbox with descriptive text.
 *
 * @param props - Toggle label, description, and change handler.
 * @returns A reusable toggle field.
 */
function ToggleField({
  title,
  description,
  checked,
  onChange,
}: ToggleFieldProps) {
  return (
    <label className="flex cursor-pointer items-start justify-between gap-4">
      <span className="min-w-0">
        <span className="block text-sm font-medium text-gray-700">{title}</span>
        <span className="mt-1 block text-xs leading-6 text-gray-400">
          {description}
        </span>
      </span>

      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="mt-1 size-4 shrink-0 cursor-pointer accent-[#123f35]"
      />
    </label>
  );
}

/**
 * Props accepted by the attribute settings section.
 */
type AttributeSettingsSectionProps = {
  /** Whether the attribute is available in product filters. */
  isFilterable: boolean;
  /** Whether the attribute is required. */
  isRequired: boolean;
  /** Current attribute status. */
  status: "active" | "inactive";
  /** Handles changes to the filterable setting. */
  onFilterableChange: (checked: boolean) => void;
  /** Handles changes to the required setting. */
  onRequiredChange: (checked: boolean) => void;
  /** Handles changes to the attribute status. */
  onStatusChange: (status: "active" | "inactive") => void;
};

/**
 * Renders filter, required, and status settings.
 *
 * @param props - Current settings and their change handlers.
 * @returns The attribute settings section.
 */
export default function AttributeSettingsSection({
  isFilterable,
  isRequired,
  status,
  onFilterableChange,
  onRequiredChange,
  onStatusChange,
}: AttributeSettingsSectionProps) {
  return (
    <section className="rounded-2xl border border-[#eae9e3] bg-white p-5">
      <h2 className="mb-5 font-bold text-gray-800">تنظیمات ویژگی</h2>

      <div className="space-y-5">
        <ToggleField
          title="قابل استفاده در فیلتر"
          description="این ویژگی در فیلترهای صفحه محصولات نمایش داده شود."
          checked={isFilterable}
          onChange={onFilterableChange}
        />

        <div className="border-t border-[#f0f0eb]" />

        <ToggleField
          title="ویژگی ضروری"
          description="ثبت محصول بدون مقدار این ویژگی مجاز نباشد."
          checked={isRequired}
          onChange={onRequiredChange}
        />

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
