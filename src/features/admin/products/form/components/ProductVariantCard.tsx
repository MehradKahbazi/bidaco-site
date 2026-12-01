import { Trash2 } from "lucide-react";

import VariantAttributeField from "./VariantAttributeField";
import VariantPricingFields from "./VariantPricingFields";
import VariantStatusControls from "./VariantStatusControls";
import VariantStockFields from "./VariantStockFields";

import type {
  VariantAttribute,
  VariantFormValue,
  Warehouse,
} from "../types/product-form.types";

type ProductVariantCardProps = {
  variant: VariantFormValue;
  index: number;
  totalVariants: number;
  activeWarehouses: Warehouse[];
  variantAttributes: VariantAttribute[];
  updateVariant: <K extends keyof VariantFormValue>(
    index: number,
    field: K,
    value: VariantFormValue[K],
  ) => void;
  updateVariantStock: (
    index: number,
    warehouseId: number,
    quantity: string,
  ) => void;
  removeVariant: (index: number) => void;
  setDefaultVariant: (index: number) => void;
};

/**
 * Renders one product variant card.
 *
 * Variant-specific fields are delegated to smaller components.
 *
 * @param props - Variant data and variant management handlers.
 * @returns Product variant card.
 */
export default function ProductVariantCard({
  variant,
  index,
  totalVariants,
  activeWarehouses,
  variantAttributes,
  updateVariant,
  updateVariantStock,
  removeVariant,
  setDefaultVariant,
}: ProductVariantCardProps) {
  /**
   * Updates the selected values of one variant attribute.
   *
   * @param attributeId - Attribute identifier.
   * @param valueIds - Selected attribute value identifiers.
   */
  function updateAttribute(attributeId: number, valueIds: number[]) {
    updateVariant(index, "attributes", {
      ...variant.attributes,
      [attributeId]: valueIds,
    });
  }

  return (
    <div className="rounded-xl border border-[#eae9e3] p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h3 className="text-sm font-bold text-gray-800">متغیر {index + 1}</h3>

          {variant.isDefault && (
            <span className="rounded-full bg-[#edf4e9] px-2.5 py-1 text-[11px] text-[#315b3d]">
              پیش‌فرض
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => removeVariant(index)}
          disabled={totalVariants === 1}
          className="inline-flex items-center gap-1 text-xs text-red-500 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Trash2 size={14} />
          حذف
        </button>
      </div>

      <VariantPricingFields
        variant={variant}
        index={index}
        updateVariant={updateVariant}
      />

      {variantAttributes.length > 0 && (
        <div className="mt-5 border-t border-[#f0efe9] pt-4">
          <h4 className="mb-3 text-sm font-semibold text-gray-700">
            ویژگی‌های این متغیر
          </h4>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {variantAttributes.map((attribute) => (
              <VariantAttributeField
                key={attribute.id}
                attribute={attribute}
                selectedValues={variant.attributes[attribute.id] ?? []}
                onChange={(valueIds) => updateAttribute(attribute.id, valueIds)}
              />
            ))}
          </div>
        </div>
      )}

      <VariantStatusControls
        variant={variant}
        index={index}
        updateVariant={updateVariant}
        setDefaultVariant={setDefaultVariant}
      />

      <VariantStockFields
        variant={variant}
        index={index}
        activeWarehouses={activeWarehouses}
        updateVariantStock={updateVariantStock}
      />
    </div>
  );
}
