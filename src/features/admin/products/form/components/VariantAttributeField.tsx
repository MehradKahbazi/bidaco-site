import type { VariantAttribute } from "../types/product-form.types";

type VariantAttributeFieldProps = {
  attribute: VariantAttribute;
  selectedValues: number[];
  onChange: (valueIds: number[]) => void;
};

const inputClass =
  "w-full rounded-xl border border-[#eae9e3] bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#78936e] focus:ring-2 focus:ring-[#edf4e9] disabled:cursor-not-allowed disabled:bg-gray-50";

const labelClass = "mb-2 block text-sm font-medium text-gray-700";

/**
 * Renders selectable values for one variant attribute.
 *
 * Supports single-select, multi-select and color attributes.
 *
 * @param props - Attribute definition, selected values and change handler.
 * @returns Attribute selection control.
 */
export default function VariantAttributeField({
  attribute,
  selectedValues,
  onChange,
}: VariantAttributeFieldProps) {
  if (attribute.type === "MULTI_SELECT") {
    return (
      <div>
        <span className={labelClass}>{attribute.name}</span>

        <div className="flex flex-wrap gap-3 rounded-xl border border-[#eae9e3] p-3">
          {attribute.values.map((item) => {
            const checked = selectedValues.includes(item.id);

            return (
              <label
                key={item.id}
                className="flex cursor-pointer items-center gap-2 text-sm text-gray-600"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={(event) => {
                    onChange(
                      event.target.checked
                        ? [...selectedValues, item.id]
                        : selectedValues.filter((id) => id !== item.id),
                    );
                  }}
                  className="accent-[#123f35]"
                />
                {item.value}
              </label>
            );
          })}
        </div>
      </div>
    );
  }

  if (attribute.type === "COLOR") {
    return (
      <div>
        <span className={labelClass}>{attribute.name}</span>

        <div className="flex flex-wrap gap-3 rounded-xl border border-[#eae9e3] p-3">
          {attribute.values.map((item) => {
            const selected = selectedValues.includes(item.id);

            return (
              <button
                key={item.id}
                type="button"
                title={item.value}
                aria-label={item.value}
                aria-pressed={selected}
                onClick={() => onChange(selected ? [] : [item.id])}
                className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs transition ${
                  selected
                    ? "border-[#123f35] bg-[#edf4e9] text-[#123f35]"
                    : "border-[#eae9e3] text-gray-600 hover:border-[#78936e]"
                }`}
              >
                <span
                  className="h-5 w-5 rounded-full border border-black/10"
                  style={{
                    backgroundColor: item.colorHex || "#e5e7eb",
                  }}
                />
                {item.value}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div>
      <label className={labelClass}>{attribute.name}</label>

      <select
        value={selectedValues[0] ?? ""}
        onChange={(event) =>
          onChange(event.target.value ? [Number(event.target.value)] : [])
        }
        className={inputClass}
      >
        <option value="">انتخاب {attribute.name}</option>

        {attribute.values.map((item) => (
          <option key={item.id} value={item.id}>
            {item.value}
          </option>
        ))}
      </select>
    </div>
  );
}
