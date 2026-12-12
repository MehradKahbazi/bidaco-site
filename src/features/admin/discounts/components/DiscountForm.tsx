"use client";

import { useAdminCoupon } from "../hooks/discounts.queries";

import DiscountFormHeader from "./discount-form/components/DiscountFormHeader";
import DiscountDetailsSection from "./discount-form/components/DiscountDetailsSection";
import DiscountLimitsSection from "./discount-form/components/DiscountLimitsSection";
import DiscountValiditySection from "./discount-form/components/DiscountValiditySection";
import DiscountStatusSection from "./discount-form/components/DiscountStatusSection";
import DiscountAssignmentsSection from "./discount-form/components/DiscountAssignmentsSection";
import DiscountFormActions from "./discount-form/components/DiscountFormActions";
import DiscountFormFeedback from "./discount-form/components/DiscountFormFeedback";

import { useDiscountForm } from "./discount-form/hooks/useDiscountForm";

import type {
  DiscountFormMode,
  DiscountFormInitialData,
} from "./discount-form/types/discount-form.types";

type DiscountFormProps = {
  mode: DiscountFormMode;
  couponId?: number;
};

/**
 * Renders the administrative coupon create or edit form.
 *
 * @param props - Form mode and optional coupon identifier.
 * @returns Coupon form or its loading/error state.
 */
export default function DiscountForm({ mode, couponId }: DiscountFormProps) {
  const couponQuery = useAdminCoupon(mode === "edit" ? (couponId ?? 0) : 0);

  if (mode === "edit") {
    if (!couponId || !Number.isInteger(couponId) || couponId <= 0) {
      return (
        <div
          className="rounded-xl bg-red-50 p-4 text-sm text-red-700"
          dir="rtl"
        >
          شناسه کد تخفیف معتبر نیست.
        </div>
      );
    }

    if (couponQuery.isLoading) {
      return (
        <div className="py-16 text-center text-sm text-gray-500" dir="rtl">
          در حال دریافت اطلاعات کد تخفیف...
        </div>
      );
    }

    if (couponQuery.isError || !couponQuery.data) {
      return (
        <div
          className="rounded-xl bg-red-50 p-4 text-sm text-red-700"
          dir="rtl"
        >
          دریافت اطلاعات کد تخفیف با خطا مواجه شد.
          <button
            type="button"
            onClick={() => void couponQuery.refetch()}
            className="mr-3 underline"
          >
            تلاش مجدد
          </button>
        </div>
      );
    }

    return <DiscountFormEditor mode={mode} initialCoupon={couponQuery.data} />;
  }

  return <DiscountFormEditor mode={mode} />;
}

type DiscountFormEditorProps = {
  mode: DiscountFormMode;
  initialCoupon?: DiscountFormInitialData;
};

/**
 * Renders the editable coupon fields after initial data is available.
 *
 * @param props - Form mode and optional initial coupon.
 * @returns Coupon editor.
 */
function DiscountFormEditor({ mode, initialCoupon }: DiscountFormEditorProps) {
  const { values, error, notice, isSubmitting, updateField, handleSubmit } =
    useDiscountForm(mode, initialCoupon);

  return (
    <div className="space-y-6" dir="rtl">
      <DiscountFormHeader mode={mode} />

      <DiscountFormFeedback error={error} notice={notice} />

      <form
        onSubmit={(event) => {
          event.preventDefault();
          void handleSubmit();
        }}
        className="space-y-5"
      >
        <DiscountDetailsSection values={values} onChange={updateField} />

        <DiscountLimitsSection values={values} onChange={updateField} />

        <DiscountValiditySection values={values} onChange={updateField} />

        <DiscountAssignmentsSection
          values={values}
          initialCoupon={initialCoupon}
          onChange={updateField}
        />

        <DiscountStatusSection
          active={values.active}
          onChange={(active) => updateField("active", active)}
        />

        <DiscountFormActions mode={mode} isSubmitting={isSubmitting} />
      </form>
    </div>
  );
}
