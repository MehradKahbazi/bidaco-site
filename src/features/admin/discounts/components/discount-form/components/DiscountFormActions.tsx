import Link from "next/link";
import { Save } from "lucide-react";

import type { DiscountFormMode } from "../types/discount-form.types";

type DiscountFormActionsProps = {
  mode: DiscountFormMode;
  isSubmitting: boolean;
};

/**
 * Renders coupon form submission and cancellation actions.
 *
 * @param props - Form mode and submission state.
 * @returns Form action buttons.
 */
export default function DiscountFormActions({
  mode,
  isSubmitting,
}: DiscountFormActionsProps) {
  return (
    <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
      <Link
        href="/admin/discounts"
        className="rounded-xl border border-[#eae9e3] px-5 py-3 text-center text-sm text-gray-600"
      >
        انصراف
      </Link>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123f35] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#0d3028] disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Save size={17} />

        {isSubmitting
          ? "در حال ذخیره..."
          : mode === "create"
            ? "ثبت کد تخفیف"
            : "ذخیره تغییرات"}
      </button>
    </div>
  );
}
