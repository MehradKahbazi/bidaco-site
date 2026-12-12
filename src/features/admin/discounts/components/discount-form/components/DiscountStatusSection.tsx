type DiscountStatusSectionProps = {
  active: boolean;
  onChange: (active: boolean) => void;
};

/**
 * Renders the coupon activation control.
 *
 * @param props - Current activation state and updater.
 * @returns Coupon status section.
 */
export default function DiscountStatusSection({
  active,
  onChange,
}: DiscountStatusSectionProps) {
  return (
    <section className="rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-6">
      <h2 className="mb-4 font-bold text-[#123f35]">وضعیت کد تخفیف</h2>

      <label className="flex cursor-pointer items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-gray-700">
            فعال‌سازی کد تخفیف
          </p>

          <p className="mt-1 text-xs text-gray-400">
            کد غیرفعال در سفارش‌ها قابل استفاده نخواهد بود.
          </p>
        </div>

        <span className="relative inline-flex">
          <input
            type="checkbox"
            checked={active}
            onChange={(event) => onChange(event.target.checked)}
            className="peer sr-only"
          />

          <span className="h-6 w-11 rounded-full bg-gray-300 transition peer-checked:bg-[#123f35]" />
          <span className="absolute right-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition peer-checked:translate-x-[-20px]" />
        </span>
      </label>
    </section>
  );
}
