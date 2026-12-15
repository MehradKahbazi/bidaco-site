"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MutableRefObject,
} from "react";

import {
  validateCheckoutCoupon,
  type CheckoutCouponPreview,
} from "@/features/checkout/api/checkout.api";

import type {
  CheckoutPurchaseMode,
  CheckoutSession,
} from "@/features/checkout/types/checkout-session.types";

interface UseCheckoutCouponProps {
  session: CheckoutSession;
  sessionRef: MutableRefObject<CheckoutSession>;
  purchaseMode: CheckoutPurchaseMode;
  hasOnlineItems: boolean;
  hasBulkItems: boolean;
  cartSignature: string;
  isRestoring: boolean;
  isCartLoading: boolean;
  commitSession: (session: CheckoutSession) => void;
  setError: (error: string | null) => void;
}

/**
 * Determines whether checkout submission has already started.
 *
 * @param session - Current checkout session.
 * @returns True when submission identifiers or results exist.
 */
function hasStartedSubmission(session: CheckoutSession): boolean {
  return Boolean(
    session.checkoutIdempotencyKey ||
    session.orderIdempotencyKey ||
    session.bulkRequestIdempotencyKey ||
    session.submission,
  );
}

/**
 * Manages coupon application and validation for the complete checkout.
 *
 * @param props - Coupon management dependencies.
 * @returns Coupon state and actions.
 */
export function useCheckoutCoupon({
  session,
  sessionRef,
  purchaseMode,
  hasOnlineItems,
  hasBulkItems,
  cartSignature,
  isRestoring,
  isCartLoading,
  commitSession,
  setError,
}: UseCheckoutCouponProps) {
  const [preview, setPreview] = useState<CheckoutCouponPreview | null>(null);
  const [validatedCartSignature, setValidatedCartSignature] = useState<
    string | null
  >(null);
  const [isManuallyValidating, setIsManuallyValidating] = useState(false);

  const validationRequestRef = useRef(0);

  const hasEligibleItems = hasOnlineItems || hasBulkItems;

  const canUseCoupon = hasEligibleItems && !hasStartedSubmission(session);

  /**
   * Applies and validates a coupon for the selected purchase mode.
   *
   * @param code - Coupon code entered by the customer.
   * @returns Resolves when validation finishes.
   */
  const applyCoupon = useCallback(
    async (code: string): Promise<void> => {
      const normalizedCode = code.trim().toUpperCase();

      if (!normalizedCode) {
        setError("لطفاً کد تخفیف را وارد کن.");
        return;
      }

      if (!hasOnlineItems && !hasBulkItems) {
        setError("سبد خرید خالی است.");
        return;
      }

      if (hasStartedSubmission(sessionRef.current)) {
        setError("پس از شروع ثبت سفارش، امکان تغییر کد تخفیف وجود ندارد.");
        return;
      }

      const requestId = ++validationRequestRef.current;

      setIsManuallyValidating(true);
      setError(null);

      try {
        const result = await validateCheckoutCoupon(
          normalizedCode,
          purchaseMode,
        );

        if (requestId !== validationRequestRef.current) {
          return;
        }

        const currentSession = sessionRef.current;

        if (hasStartedSubmission(currentSession)) {
          return;
        }

        commitSession({
          ...currentSession,
          couponCode: result.couponCode,
        });

        setPreview(result);
        setValidatedCartSignature(cartSignature);
        setError(null);
      } catch (validationError: unknown) {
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
          setIsManuallyValidating(false);
        }
      }
    },
    [
      cartSignature,
      commitSession,
      hasBulkItems,
      hasOnlineItems,
      purchaseMode,
      sessionRef,
      setError,
    ],
  );

  /**
   * Removes the currently applied coupon.
   */
  const removeCoupon = useCallback(() => {
    validationRequestRef.current += 1;

    const currentSession = sessionRef.current;

    if (hasStartedSubmission(currentSession)) {
      return;
    }

    commitSession({
      ...currentSession,
      couponCode: null,
    });

    setPreview(null);
    setValidatedCartSignature(null);
    setIsManuallyValidating(false);
    setError(null);
  }, [commitSession, sessionRef, setError]);

  /**
   * Revalidates the stored coupon when the cart or purchase mode changes.
   *
   * State updates are handled in asynchronous callbacks to avoid
   * synchronous state updates inside the effect body.
   */
  useEffect(() => {
    const couponCode = session.couponCode;

    if (!couponCode || isRestoring || isCartLoading) {
      return;
    }

    if (hasStartedSubmission(session)) {
      return;
    }

    if (!canUseCoupon) {
      validationRequestRef.current += 1;

      const currentSession = sessionRef.current;

      commitSession({
        ...currentSession,
        couponCode: null,
      });

      return;
    }

    if (validatedCartSignature === cartSignature) {
      return;
    }

    const requestId = ++validationRequestRef.current;
    let isActive = true;

    void validateCheckoutCoupon(couponCode, purchaseMode)
      .then((result) => {
        if (!isActive || requestId !== validationRequestRef.current) {
          return;
        }

        setPreview(result);
        setValidatedCartSignature(cartSignature);
        setError(null);
      })
      .catch((validationError: unknown) => {
        if (!isActive || requestId !== validationRequestRef.current) {
          return;
        }

        const currentSession = sessionRef.current;

        if (!hasStartedSubmission(currentSession)) {
          commitSession({
            ...currentSession,
            couponCode: null,
          });
        }

        setPreview(null);
        setValidatedCartSignature(null);

        setError(
          validationError instanceof Error
            ? validationError.message
            : "اعتبار کد تخفیف تأیید نشد.",
        );
      });

    return () => {
      isActive = false;
    };
  }, [
    canUseCoupon,
    cartSignature,
    commitSession,
    isCartLoading,
    isRestoring,
    session,
    session.couponCode,
    sessionRef,
    setError,
    validatedCartSignature,
    purchaseMode,
  ]);

  const currentPreview =
    canUseCoupon && validatedCartSignature === cartSignature ? preview : null;

  return {
    couponCode: canUseCoupon ? session.couponCode : null,
    couponPreview: currentPreview,
    isValidatingCoupon: canUseCoupon && isManuallyValidating,
    applyCoupon,
    removeCoupon,
  };
}
