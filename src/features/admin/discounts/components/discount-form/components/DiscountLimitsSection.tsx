import type { DiscountFormValues } from "../types/discount-form.types";

type DiscountLimitsSectionProps = {
  values: DiscountFormValues;
  onChange: <K extends keyof DiscountFormValues>(
    field: K,
    value: DiscountFormValues[K],
  ) => void;
};

const inputClass =
  "w-full rounded-xl border border-[#eae9e3] bg-white px-3 py-3 text-sm outline-none transition focus:border-[#78936e]";

/**
 * Renders global and per-customer coupon usage limits.
 *
 * @param props - Current form values and field updater.
 * @returns Coupon usage limits section.
 */
export default function DiscountLimitsSection({
  values,
  onChange,
}: DiscountLimitsSectionProps) {
  return (
    <section className="rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-6">
      <h2 className="mb-5 font-bold text-[#123f35]">محدودیت استفاده</h2>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="block space-y-2">
          <span className="text-sm font-medium text-gray-600">
            حداکثر تعداد استفاده کل
          </span>

          <input
            type="number"
            min="1"
            step="1"
            value={values.usageLimit}
            onChange={(event) => onChange("usageLimit", event.target.value)}
            placeholder="خالی = نامحدود"
            className={inputClass}
          />
        </label>

        <label className="block space-y-2">
          <span className="text-sm font-medium text-gray-600">
            حداکثر استفاده هر مشتری
          </span>

          <input
            type="number"
            min="1"
            step="1"
            value={values.perUserLimit}
            onChange={(event) => onChange("perUserLimit", event.target.value)}
            placeholder="خالی = نامحدود"
            className={inputClass}
          />
        </label>
      </div>

      <p className="mt-4 text-xs leading-6 text-gray-400">
        در صورت خالی گذاشتن هر فیلد، محدودیتی برای آن در نظر گرفته نمی‌شود.
      </p>
    </section>
  );
}
