import Link from "next/link";
import { ArrowRight } from "lucide-react";

import type { DiscountFormMode } from "../types/discount-form.types";

type DiscountFormHeaderProps = {
  mode: DiscountFormMode;
};

/**
 * Renders the coupon form heading and back navigation.
 *
 * @param props - Form mode.
 * @returns Coupon form header.
 */
export default function DiscountFormHeader({ mode }: DiscountFormHeaderProps) {
  return (
    <div className="flex items-center gap-3">
      <Link
        href="/admin/discounts"
        className="rounded-xl border border-[#eae9e3] p-2 text-gray-500 hover:bg-white"
        aria-label="بازگشت"
      >
        <ArrowRight size={19} />
      </Link>

      <div>
        <h1 className="text-xl font-bold text-[#123f35] sm:text-2xl">
          {mode === "create" ? "ایجاد کد تخفیف" : "ویرایش کد تخفیف"}
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          اطلاعات و شرایط استفاده از کد تخفیف را تنظیم کنید.
        </p>
      </div>
    </div>
  );
}
