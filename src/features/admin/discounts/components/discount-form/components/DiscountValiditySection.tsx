import type { DiscountFormValues } from "../types/discount-form.types";

type DiscountValiditySectionProps = {
  values: DiscountFormValues;
  onChange: <K extends keyof DiscountFormValues>(
    field: K,
    value: DiscountFormValues[K],
  ) => void;
};

const inputClass =
  "w-full rounded-xl border border-[#eae9e3] bg-white px-3 py-3 text-sm outline-none transition focus:border-[#78936e]";

/**
 * Renders coupon activation and expiration date inputs.
 *
 * @param props - Current form values and field updater.
 * @returns Coupon validity section.
 */
export default function DiscountValiditySection({
  values,
  onChange,
}: DiscountValiditySectionProps) {
  return (
    <section className="rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-6">
      <h2 className="mb-5 font-bold text-[#123f35]">مدت اعتبار</h2>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="block space-y-2">
          <span className="text-sm font-medium text-gray-600">تاریخ شروع</span>

          <input
            type="date"
            value={values.startsAt}
            onChange={(event) => onChange("startsAt", event.target.value)}
            className={inputClass}
          />
        </label>

        <label className="block space-y-2">
          <span className="text-sm font-medium text-gray-600">تاریخ پایان</span>

          <input
            type="date"
            min={values.startsAt || undefined}
            value={values.expiresAt}
            onChange={(event) => onChange("expiresAt", event.target.value)}
            className={inputClass}
          />
        </label>
      </div>

      <p className="mt-4 text-xs leading-6 text-gray-400">
        تاریخ پایان تا آخرین لحظه همان روز معتبر خواهد بود.
      </p>
    </section>
  );
}
