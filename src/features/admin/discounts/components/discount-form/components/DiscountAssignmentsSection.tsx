import type { AdminCoupon } from "../../../types/coupon-api.types";

import type { DiscountFormValues } from "../types/discount-form.types";

import ProductAssignmentPicker from "./ProductAssignmentPicker";
import CategoryAssignmentPicker from "./CategoryAssignmentPicker";

type DiscountAssignmentsSectionProps = {
  values: DiscountFormValues;
  initialCoupon?: AdminCoupon;
  onChange: <K extends keyof DiscountFormValues>(
    field: K,
    value: DiscountFormValues[K],
  ) => void;
};

/**
 * Renders product and category coupon assignment selectors.
 *
 * @param props - Form values, initial coupon relations and field updater.
 * @returns Coupon assignment section.
 */
export default function DiscountAssignmentsSection({
  values,
  initialCoupon,
  onChange,
}: DiscountAssignmentsSectionProps) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-bold text-[#123f35]">محدوده اعمال تخفیف</h2>

        <p className="mt-1 text-sm leading-6 text-gray-500">
          اگر هیچ محصول یا دسته‌بندی انتخاب نشود، کد تخفیف برای تمام محصولات
          واجد شرایط قابل استفاده خواهد بود.
        </p>
      </div>

      <ProductAssignmentPicker
        selectedIds={values.productIds}
        initialProducts={initialCoupon?.couponProducts ?? []}
        onChange={(ids) => onChange("productIds", ids)}
      />

      <CategoryAssignmentPicker
        selectedIds={values.categoryIds}
        onChange={(ids) => onChange("categoryIds", ids)}
      />
    </div>
  );
}
