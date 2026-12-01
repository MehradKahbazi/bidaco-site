import type { VariantFormValue } from "../types/product-form.types";

type VariantPricingFieldsProps = {
  variant: VariantFormValue;
  index: number;
  updateVariant: <K extends keyof VariantFormValue>(
    index: number,
    field: K,
    value: VariantFormValue[K],
  ) => void;
};

const inputClass =
  "w-full rounded-xl border border-[#eae9e3] bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#78936e] focus:ring-2 focus:ring-[#edf4e9] disabled:cursor-not-allowed disabled:bg-gray-50";

const labelClass = "mb-2 block text-sm font-medium text-gray-700";

/**
 * Renders SKU, barcode, pricing and ordering fields for a product variant.
 *
 * @param props - Variant data and update handler.
 * @returns Variant pricing and ordering fields.
 */
export default function VariantPricingFields({
  variant,
  index,
  updateVariant,
}: VariantPricingFieldsProps) {
  return (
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
          onChange={(event) => updateVariant(index, "sku", event.target.value)}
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

      <div className="sm:col-span-2">
        <label className={labelClass}>
          حداکثر تعداد خرید آنلاین
          <span className="mr-1 text-red-500">*</span>
        </label>

        <input
          required
          type="number"
          min="1"
          step="1"
          value={variant.maxOnlineOrderQuantity}
          onChange={(event) =>
            updateVariant(index, "maxOnlineOrderQuantity", event.target.value)
          }
          placeholder="مثلاً ۲۰"
          className={inputClass}
        />

        <p className="mt-2 text-xs leading-6 text-gray-500">
          مشتری می‌تواند تا این تعداد از این متغیر را به‌صورت آنلاین سفارش دهد.
          برای تعداد بیشتر، امکان ثبت درخواست خرید عمده ارائه می‌شود.
        </p>
      </div>
    </div>
  );
}
