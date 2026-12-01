import type { VariantFormValue } from "../types/product-form.types";

type VariantStatusControlsProps = {
  variant: VariantFormValue;
  index: number;
  updateVariant: <K extends keyof VariantFormValue>(
    index: number,
    field: K,
    value: VariantFormValue[K],
  ) => void;
  setDefaultVariant: (index: number) => void;
};

/**
 * Renders active and default controls for a product variant.
 *
 * Inactive variants cannot be selected as the default variant.
 *
 * @param props - Variant data and update handlers.
 * @returns Variant status controls.
 */
export default function VariantStatusControls({
  variant,
  index,
  updateVariant,
  setDefaultVariant,
}: VariantStatusControlsProps) {
  return (
    <div className="mt-4 flex flex-wrap gap-5 border-t border-[#f0efe9] pt-4">
      <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-600">
        <input
          type="checkbox"
          checked={variant.active}
          onChange={(event) =>
            updateVariant(index, "active", event.target.checked)
          }
          className="accent-[#123f35]"
        />
        فعال
      </label>

      <label
        className={`flex items-center gap-2 text-sm ${
          variant.active
            ? "cursor-pointer text-gray-600"
            : "cursor-not-allowed text-gray-400"
        }`}
      >
        <input
          type="radio"
          name="defaultVariant"
          checked={variant.isDefault}
          disabled={!variant.active}
          onChange={() => setDefaultVariant(index)}
          className="accent-[#123f35] disabled:cursor-not-allowed"
        />
        متغیر پیش‌فرض
      </label>
    </div>
  );
}
