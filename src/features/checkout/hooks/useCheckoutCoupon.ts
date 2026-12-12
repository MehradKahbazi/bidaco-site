"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { validateCheckoutCoupon } from "@/features/checkout/api/checkout.api";

import type { CheckoutCouponPreview } from "@/features/checkout/api/checkout.api";

import type {
  CheckoutPurchaseMode,
  CheckoutSession,
} from "@/features/checkout/types/checkout-session.types";

/**
 * Properties required to manage checkout coupon validation.
 */
interface UseCheckoutCouponProps {
  /** Current checkout session. */
  session: CheckoutSession;

  /** Mutable reference to the latest checkout session. */
  sessionRef: React.MutableRefObject<CheckoutSession>;

  /** Selected checkout purchase mode. */
  purchaseMode: CheckoutPurchaseMode;

  /** Whether the checkout contains online-eligible items. */
  hasOnlineItems: boolean;

  /** Whether checkout session restoration is in progress. */
  isRestoring: boolean;

  /** Whether cart data is still loading. */
  isCartLoading: boolean;

  /** Persists a new checkout session. */
  commitSession: (session: CheckoutSession) => void;

  /** Updates the shared checkout error state. */
  setError: (error: string | null) => void;
}

/**
 * Manages coupon application and preview during checkout.
 *
 * @param props - Coupon management dependencies.
 * @returns Coupon preview, validation state, and coupon actions.
 */
export function useCheckoutCoupon({
  session,
  sessionRef,
  purchaseMode,
  hasOnlineItems,
  isRestoring,
  isCartLoading,
  commitSession,
  setError,
}: UseCheckoutCouponProps) {
  const [preview, setPreview] = useState<CheckoutCouponPreview | null>(null);
  const [isValidating, setIsValidating] = useState(false);

  const validationRequestRef = useRef(0);

  /**
   * Applies a coupon after validating it against the backend cart.
   *
   * @param code - Coupon code entered by the customer.
   * @returns Resolves after the coupon preview is loaded.
   */
  const applyCoupon = useCallback(
    async (code: string) => {
      const normalizedCode = code.trim().toUpperCase();

      if (!normalizedCode) {
        setError("لطفاً کد تخفیف را وارد کن.");
        return;
      }

      if (purchaseMode === "ALL_BULK" || !hasOnlineItems) {
        setError("کد تخفیف فقط برای سفارش آنلاین قابل استفاده است.");
        return;
      }

      if (
        sessionRef.current.orderIdempotencyKey ||
        sessionRef.current.bulkRequestIdempotencyKey ||
        sessionRef.current.submission
      ) {
        setError("پس از شروع ثبت سفارش، امکان تغییر کد تخفیف وجود ندارد.");
        return;
      }

      const requestId = ++validationRequestRef.current;

      setIsValidating(true);
      setError(null);

      try {
        const result = await validateCheckoutCoupon(normalizedCode);

        if (requestId !== validationRequestRef.current) {
          return;
        }

        const currentSession = sessionRef.current;

        commitSession({
          ...currentSession,
          couponCode: result.couponCode,
        });

        setPreview(result);
        setError(null);
      } catch (validationError) {
        if (requestId !== validationRequestRef.current) {
          return;
        }

        setError(
          validationError instanceof Error
            ? validationError.message
            : "اعتبارسنجی کد تخفیف انجام نشد.",
        );
      } finally {
        if (requestId === validationRequestRef.current) {
          setIsValidating(false);
        }
      }
    },
    [commitSession, hasOnlineItems, purchaseMode, sessionRef, setError],
  );

  /**
   * Removes the currently applied coupon.
   */
  const removeCoupon = useCallback(() => {
    validationRequestRef.current += 1;

    const currentSession = sessionRef.current;

    if (
      currentSession.orderIdempotencyKey ||
      currentSession.bulkRequestIdempotencyKey ||
      currentSession.submission
    ) {
      return;
    }

    commitSession({
      ...currentSession,
      couponCode: null,
    });

    setPreview(null);
    setIsValidating(false);
    setError(null);
  }, [commitSession, sessionRef, setError]);

  /**
   * Revalidates a persisted coupon after restoring the checkout session.
   *
   * @remarks
   * A stored coupon is never trusted without a fresh backend validation.
   */
  useEffect(() => {
    const couponCode = session.couponCode;

    if (
      !couponCode ||
      isRestoring ||
      isCartLoading ||
      !hasOnlineItems ||
      purchaseMode !== "SPLIT" ||
      preview?.couponCode === couponCode
    ) {
      return;
    }

    const requestId = ++validationRequestRef.current;
    let isActive = true;

    void validateCheckoutCoupon(couponCode)
      .then((result) => {
        if (!isActive || requestId !== validationRequestRef.current) {
          return;
        }

        setPreview(result);
      })
      .catch((validationError: unknown) => {
        if (!isActive || requestId !== validationRequestRef.current) {
          return;
        }

        const currentSession = sessionRef.current;

        commitSession({
          ...currentSession,
          couponCode: null,
        });

        setPreview(null);

        setError(
          validationError instanceof Error
            ? validationError.message
            : "اعتبار کد تخفیف ذخیره‌شده تأیید نشد.",
        );
      });

    return () => {
      isActive = false;
    };
  }, [
    commitSession,
    hasOnlineItems,
    isCartLoading,
    isRestoring,
    preview?.couponCode,
    purchaseMode,
    session.couponCode,
    sessionRef,
    setError,
  ]);

  return {
    couponCode: session.couponCode,
    couponPreview: preview,
    isValidatingCoupon: isValidating,
    applyCoupon,
    removeCoupon,
  };
}
