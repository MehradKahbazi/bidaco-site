import { Trash2 } from "lucide-react";

import type { VariantFormValue, Warehouse } from "../types/product-form.types";

type ProductVariantCardProps = {
  variant: VariantFormValue;
  index: number;
  totalVariants: number;
  activeWarehouses: Warehouse[];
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

const inputClass =
  "w-full rounded-xl border border-[#eae9e3] bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#78936e] focus:ring-2 focus:ring-[#edf4e9] disabled:cursor-not-allowed disabled:bg-gray-50";

const labelClass = "mb-2 block text-sm font-medium text-gray-700";

/**
 * Renders one editable product variant, including its pricing and warehouse stock.
 *
 * @param props - Variant data and variant management handlers.
 * @returns Product variant card.
 */
export default function ProductVariantCard({
  variant,
  index,
  totalVariants,
  activeWarehouses,
  updateVariant,
  updateVariantStock,
  removeVariant,
  setDefaultVariant,
}: ProductVariantCardProps) {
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

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass}>
            SKU <span className="text-red-500">*</span>
          </label>
          <input
            required
            dir="ltr"
            maxLength={100}
            value={variant.sku}
            onChange={(event) =>
              updateVariant(index, "sku", event.target.value)
            }
            placeholder="PAP-A4-001"
            className={`${inputClass} text-left`}
          />
        </div>

        <div>
          <label className={labelClass}>بارکد</label>
          <input
            dir="ltr"
            maxLength={100}
            value={variant.barcode}
            onChange={(event) =>
              updateVariant(index, "barcode", event.target.value)
            }
            className={`${inputClass} text-left`}
          />
        </div>

        <div>
          <label className={labelClass}>
            قیمت (تومان) <span className="text-red-500">*</span>
          </label>
          <input
            required
            type="number"
            min="0"
            step="1"
            value={variant.price}
            onChange={(event) =>
              updateVariant(index, "price", event.target.value)
            }
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>قیمت مقایسه‌ای</label>
          <input
            type="number"
            min="0"
            step="1"
            value={variant.comparePrice}
            onChange={(event) =>
              updateVariant(index, "comparePrice", event.target.value)
            }
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>حداقل تعداد سفارش</label>
          <input
            type="number"
            min="1"
            step="1"
            value={variant.minOrderQuantity}
            onChange={(event) =>
              updateVariant(index, "minOrderQuantity", event.target.value)
            }
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>گام تعداد سفارش</label>
          <input
            type="number"
            min="1"
            step="1"
            value={variant.orderQuantityStep}
            onChange={(event) =>
              updateVariant(index, "orderQuantityStep", event.target.value)
            }
            className={inputClass}
          />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-5 border-t border-[#f0efe9] pt-4">
        <label className="flex items-center gap-2 text-sm text-gray-600">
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

        <label className="flex items-center gap-2 text-sm text-gray-600">
          <input
            type="radio"
            name="defaultVariant"
            checked={variant.isDefault}
            onChange={() => setDefaultVariant(index)}
            className="accent-[#123f35]"
          />
          متغیر پیش‌فرض
        </label>
      </div>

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
    </div>
  );
}
