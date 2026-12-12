"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {
  useCreateAdminCoupon,
  useUpdateAdminCoupon,
} from "../../../hooks/discounts.queries";

import type { AdminCoupon } from "../../../types/coupon-api.types";

import type {
  DiscountFormMode,
  DiscountFormValues,
} from "../types/discount-form.types";

import {
  createDiscountFormValues,
  toDiscountFormPayload,
  validateDiscountForm,
} from "../utils/discount-form.utils";

/**
 * Manages coupon form state, validation and API submission.
 *
 * @param mode - Whether a coupon is being created or edited.
 * @param initialCoupon - Existing coupon in edit mode.
 * @returns Form state, field updater and submission handler.
 */
export function useDiscountForm(
  mode: DiscountFormMode,
  initialCoupon?: AdminCoupon,
) {
  const router = useRouter();

  const [values, setValues] = useState<DiscountFormValues>(() =>
    createDiscountFormValues(initialCoupon),
  );
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const createMutation = useCreateAdminCoupon();
  const updateMutation = useUpdateAdminCoupon();

  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  /**
   * Updates one form field without replacing the other values.
   *
   * @param field - Form field name.
   * @param value - New field value.
   * @returns Nothing.
   */
  const updateField = <K extends keyof DiscountFormValues>(
    field: K,
    value: DiscountFormValues[K],
  ) => {
    setValues((current) => ({
      ...current,
      [field]: value,
    }));
  };

  /**
   * Validates and submits the coupon to the backend.
   *
   * @returns Resolves after the API request and navigation complete.
   */
  const handleSubmit = async () => {
    if (isSubmitting) return;

    setError("");
    setNotice("");

    const validationError = validateDiscountForm(values);

    if (validationError) {
      setError(validationError);
      return;
    }

    const payload = toDiscountFormPayload(values);

    try {
      if (mode === "create") {
        await createMutation.mutateAsync(payload);
        setNotice("کد تخفیف با موفقیت ایجاد شد.");
      } else {
        if (!initialCoupon) {
          setError("اطلاعات کد تخفیف برای ویرایش در دسترس نیست.");
          return;
        }

        await updateMutation.mutateAsync({
          couponId: initialCoupon.id,
          payload,
        });

        setNotice("تغییرات کد تخفیف با موفقیت ذخیره شد.");
      }

      router.push("/admin/discounts");
      router.refresh();
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "ذخیره کد تخفیف با خطا مواجه شد.",
      );
    }
  };

  return {
    values,
    error,
    notice,
    isSubmitting,
    updateField,
    handleSubmit,
  };
}
