import { Plus } from "lucide-react";

import ProductVariantCard from "./ProductVariantCard";

import type {
  VariantAttribute,
  VariantFormValue,
  Warehouse,
} from "../types/product-form.types";

type ProductVariantsSectionProps = {
  variants: VariantFormValue[];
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
  addVariant: () => void;
  removeVariant: (index: number) => void;
  setDefaultVariant: (index: number) => void;
};

/**
 * Renders the complete product variants section.
 *
 * @param props - Variant collection and management handlers.
 * @returns Product variants section.
 */
export default function ProductVariantsSection({
  variants,
  activeWarehouses,
  variantAttributes,
  updateVariant,
  updateVariantStock,
  addVariant,
  removeVariant,
  setDefaultVariant,
}: ProductVariantsSectionProps) {
  return (
    <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <h2 className="font-bold text-gray-800">متغیرهای محصول</h2>
          <p className="mt-1 text-xs text-gray-400">
            هر متغیر یک SKU، قیمت و موجودی مستقل دارد.
          </p>
        </div>

        <button
          type="button"
          onClick={addVariant}
          className="inline-flex items-center gap-2 rounded-lg border border-[#dce8d6] px-3 py-2 text-xs font-medium text-[#315b3d] hover:bg-[#edf4e9]"
        >
          <Plus size={15} />
          افزودن متغیر
        </button>
      </div>

      <div className="space-y-5">
        {variants.map((variant, index) => (
          <ProductVariantCard
            key={variant.id ?? `new-variant-${index}`}
            variant={variant}
            index={index}
            totalVariants={variants.length}
            activeWarehouses={activeWarehouses}
            updateVariant={updateVariant}
            updateVariantStock={updateVariantStock}
            removeVariant={removeVariant}
            setDefaultVariant={setDefaultVariant}
            variantAttributes={variantAttributes}
          />
        ))}
      </div>
    </section>
  );
}
