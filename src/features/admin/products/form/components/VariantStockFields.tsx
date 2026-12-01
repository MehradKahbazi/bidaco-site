import type { VariantFormValue, Warehouse } from "../types/product-form.types";

type VariantStockFieldsProps = {
  variant: VariantFormValue;
  index: number;
  activeWarehouses: Warehouse[];
  updateVariantStock: (
    index: number,
    warehouseId: number,
    quantity: string,
  ) => void;
};

const inputClass =
  "w-full rounded-xl border border-[#eae9e3] bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#78936e] focus:ring-2 focus:ring-[#edf4e9] disabled:cursor-not-allowed disabled:bg-gray-50";

const labelClass = "mb-2 block text-sm font-medium text-gray-700";

/**
 * Renders stock quantity fields for active warehouses.
 *
 * @param props - Variant stock data and update handler.
 * @returns Warehouse stock fields.
 */
export default function VariantStockFields({
  variant,
  index,
  activeWarehouses,
  updateVariantStock,
}: VariantStockFieldsProps) {
  return (
    <div className="mt-5 border-t border-[#f0efe9] pt-4">
      <h4 className="mb-3 text-sm font-semibold text-gray-700">
        موجودی انبارها
      </h4>

      {activeWarehouses.length === 0 ? (
        <p className="text-xs text-gray-400">
          انبار فعالی برای تخصیص موجودی وجود ندارد.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {activeWarehouses.map((warehouse) => (
            <div key={warehouse.id}>
              <label className={labelClass}>{warehouse.name}</label>
              <input
                type="number"
                min="0"
                step="1"
                value={variant.stocks[warehouse.id] ?? "0"}
                onChange={(event) =>
                  updateVariantStock(index, warehouse.id, event.target.value)
                }
                className={inputClass}
              />

              {variant.id && (
                <p className="mt-1 text-[11px] text-gray-400">
                  موجودی فعلی: {variant.originalStocks[warehouse.id] ?? 0}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
