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

/**
 * Properties required to manage checkout coupon validation.
 */
interface UseCheckoutCouponProps {
  /** Current checkout session. */
  session: CheckoutSession;

  /** Reference to the latest checkout session. */
  sessionRef: MutableRefObject<CheckoutSession>;

  /** Selected checkout purchase mode. */
  purchaseMode: CheckoutPurchaseMode;

  /** Whether the checkout contains online-eligible items. */
  hasOnlineItems: boolean;

  /** Stable signature of the current online cart contents. */
  cartSignature: string;

  /** Whether checkout session restoration is in progress. */
  isRestoring: boolean;

  /** Whether cart data is still loading. */
  isCartLoading: boolean;

  /** Persists an updated checkout session. */
  commitSession: (session: CheckoutSession) => void;

  /** Updates the shared checkout error state. */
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
    session.orderIdempotencyKey ||
    session.bulkRequestIdempotencyKey ||
    session.submission,
  );
}

/**
 * Manages checkout coupon application and validation.
 *
 * @param props - Coupon management dependencies.
 * @returns Coupon state and actions.
 */
export function useCheckoutCoupon({
  session,
  sessionRef,
  purchaseMode,
  hasOnlineItems,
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

  /**
   * Determines whether coupon operations are currently allowed.
   */
  const canUseCoupon =
    purchaseMode === "SPLIT" &&
    hasOnlineItems &&
    !hasStartedSubmission(session);

  /**
   * Applies and validates a coupon entered by the customer.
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

      if (purchaseMode !== "SPLIT" || !hasOnlineItems) {
        setError("کد تخفیف فقط برای سفارش آنلاین قابل استفاده است.");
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
        const result = await validateCheckoutCoupon(normalizedCode);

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
   * Revalidates the stored coupon when the online cart changes.
   *
   * State updates are performed only inside asynchronous callbacks,
   * not synchronously inside the effect body.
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

      commitSession({
        ...sessionRef.current,
        couponCode: null,
      });

      return;
    }

    if (validatedCartSignature === cartSignature) {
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
  ]);

  /**
   * Exposes the preview only when it belongs to the current cart.
   */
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
