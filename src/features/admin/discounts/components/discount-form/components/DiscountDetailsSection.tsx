import { TicketPercent } from "lucide-react";

import type { DiscountFormValues } from "../types/discount-form.types";

type DiscountDetailsSectionProps = {
  values: DiscountFormValues;
  onChange: <K extends keyof DiscountFormValues>(
    field: K,
    value: DiscountFormValues[K],
  ) => void;
};

const inputClass =
  "w-full rounded-xl border border-[#eae9e3] bg-white px-3 py-3 text-sm outline-none transition focus:border-[#78936e]";

/**
 * Renders coupon code, applicability and discount calculation fields.
 *
 * @param props - Current form values and field updater.
 * @returns Coupon details section.
 */
export default function DiscountDetailsSection({
  values,
  onChange,
}: DiscountDetailsSectionProps) {
  return (
    <section className="rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-6">
      <div className="mb-5 flex items-center gap-2">
        <TicketPercent className="text-[#78936e]" size={20} />
        <h2 className="font-bold text-[#123f35]">اطلاعات تخفیف</h2>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="block space-y-2">
          <span className="text-sm font-medium text-gray-600">کد تخفیف</span>
          <input
            value={values.code}
            onChange={(event) =>
              onChange("code", event.target.value.toUpperCase())
            }
            placeholder="مثلاً WELCOME20"
            dir="ltr"
            maxLength={80}
            className={`${inputClass} text-left uppercase`}
          />
        </label>

        <label className="block space-y-2">
          <span className="text-sm font-medium text-gray-600">نوع تخفیف</span>
          <select
            value={values.type}
            onChange={(event) =>
              onChange("type", event.target.value as DiscountFormValues["type"])
            }
            className={inputClass}
          >
            <option value="PERCENTAGE">درصدی</option>
            <option value="FIXED">مبلغ ثابت</option>
          </select>
        </label>

        <label className="block space-y-2">
          <span className="text-sm font-medium text-gray-600">
            نوع خرید مجاز
          </span>
          <select
            value={values.applicability}
            onChange={(event) =>
              onChange(
                "applicability",
                event.target.value as DiscountFormValues["applicability"],
              )
            }
            className={inputClass}
          >
            <option value="RETAIL">فقط خرید عادی</option>
            <option value="BULK">فقط خرید عمده</option>
            <option value="BOTH">خرید عادی و عمده</option>
          </select>
        </label>

        <label className="block space-y-2">
          <span className="text-sm font-medium text-gray-600">
            {values.type === "PERCENTAGE" ? "درصد تخفیف" : "مبلغ تخفیف (تومان)"}
          </span>
          <input
            type="number"
            min="1"
            max={values.type === "PERCENTAGE" ? "100" : undefined}
            step="1"
            value={values.value}
            onChange={(event) => onChange("value", event.target.value)}
            placeholder={values.type === "PERCENTAGE" ? "۲۰" : "۵۰۰۰۰"}
            className={inputClass}
          />
        </label>

        <label className="block space-y-2">
          <span className="text-sm font-medium text-gray-600">
            حداقل مبلغ سفارش (تومان)
          </span>
          <input
            type="number"
            min="0"
            step="1"
            value={values.minOrderAmount}
            onChange={(event) => onChange("minOrderAmount", event.target.value)}
            className={inputClass}
          />
        </label>

        {values.type === "PERCENTAGE" && (
          <label className="block space-y-2">
            <span className="text-sm font-medium text-gray-600">
              سقف مبلغ تخفیف (تومان)
            </span>
            <input
              type="number"
              min="1"
              step="1"
              value={values.maxDiscountAmount}
              onChange={(event) =>
                onChange("maxDiscountAmount", event.target.value)
              }
              placeholder="اختیاری"
              className={inputClass}
            />
          </label>
        )}
      </div>

      <p className="mt-4 text-xs leading-6 text-gray-400">
        حداقل مبلغ سفارش بر اساس مجموع ارزش کالاهای کل Checkout محاسبه می‌شود؛
        اما تخفیف فقط روی نوع خرید مجاز اعمال خواهد شد.
      </p>
    </section>
  );
}
