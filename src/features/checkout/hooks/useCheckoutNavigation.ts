"use client";

import { useCallback } from "react";

import type { CheckoutSession } from "@/features/checkout/types/checkout-session.types";
import type { CheckoutStep } from "@/features/checkout/types/checkout.types";
import type { CheckoutShippingMethod } from "@/features/checkout/api/checkout.api";

/**
 * Properties required to manage checkout navigation.
 */
interface UseCheckoutNavigationProps {
  /** Current checkout session reference. */
  sessionRef: React.MutableRefObject<CheckoutSession>;

  /** Persists a new checkout session. */
  commitSession: (session: CheckoutSession) => void;

  /** Available active shipping methods. */
  shippingMethods: CheckoutShippingMethod[];

  /** Determines whether checkout requires a delivery address. */
  requiresAddress: boolean;

  /** Determines whether checkout requires a shipping method. */
  requiresShipping: boolean;

  /** Updates the shared checkout error state. */
  setError: (error: string | null) => void;
}

/**
 * Determines whether checkout submission has already started.
 *
 * @param session - Current checkout session.
 * @returns True when submission data or an idempotency key exists.
 *
 * @remarks
 * Submission is considered started as soon as its initial snapshot
 * or idempotency keys are persisted, even if no backend operation
 * has completed yet.
 */
function hasStartedSubmission(session: CheckoutSession): boolean {
  return Boolean(
    session.orderIdempotencyKey ||
    session.bulkRequestIdempotencyKey ||
    session.submission,
  );
}

/**
 * Checks whether a delivery address has been selected.
 *
 * @param session - Current checkout session.
 * @returns True when an address identifier exists.
 */
function hasSelectedAddress(session: CheckoutSession): boolean {
  return Boolean(session.selectedAddressId);
}

/**
 * Checks whether the selected shipping method is currently available.
 *
 * @param session - Current checkout session.
 * @param shippingMethods - Active shipping methods.
 * @returns True when the selected method exists in the available list.
 */
function hasValidShippingMethod(
  session: CheckoutSession,
  shippingMethods: CheckoutShippingMethod[],
): boolean {
  if (!session.selectedShippingMethodId) {
    return false;
  }

  return shippingMethods.some(
    (method) => method.id === session.selectedShippingMethodId,
  );
}

/**
 * Manages checkout step transitions and their prerequisites.
 *
 * @param props - Navigation dependencies.
 * @returns Checkout navigation actions.
 *
 * @remarks
 * Both SPLIT and ALL_BULK require a saved delivery address and an active
 * shipping method.
 *
 * Navigation is locked as soon as submission starts. This prevents
 * changing delivery information or checkout state while recovering
 * a partially completed submission.
 */
export function useCheckoutNavigation({
  sessionRef,
  commitSession,
  shippingMethods,
  requiresAddress,
  requiresShipping,
  setError,
}: UseCheckoutNavigationProps) {
  /**
   * Moves to the requested checkout step after validating prerequisites.
   *
   * @param nextStep - Requested checkout step.
   * @returns Nothing.
   */
  const goToStep = useCallback(
    (nextStep: CheckoutStep): void => {
      const currentSession = sessionRef.current;

      if (hasStartedSubmission(currentSession)) {
        return;
      }

      if (
        requiresAddress &&
        (nextStep === 2 || nextStep === 3) &&
        !hasSelectedAddress(currentSession)
      ) {
        setError("Please select a delivery address.");
        return;
      }

      if (nextStep === 3 && requiresShipping) {
        if (!currentSession.selectedShippingMethodId) {
          setError("Please select a shipping method.");
          return;
        }

        if (!hasValidShippingMethod(currentSession, shippingMethods)) {
          setError("The selected shipping method is no longer available.");
          return;
        }
      }

      setError(null);

      commitSession({
        ...currentSession,
        currentStep: nextStep,
      });
    },
    [
      commitSession,
      requiresAddress,
      requiresShipping,
      sessionRef,
      setError,
      shippingMethods,
    ],
  );

  /**
   * Continues from the address step to the shipping step.
   *
   * @returns Nothing.
   */
  const continueFromAddress = useCallback((): void => {
    const currentSession = sessionRef.current;

    if (hasStartedSubmission(currentSession)) {
      return;
    }

    if (requiresAddress && !hasSelectedAddress(currentSession)) {
      setError("Please select a delivery address.");
      return;
    }

    setError(null);

    commitSession({
      ...currentSession,
      currentStep: 2,
    });
  }, [commitSession, requiresAddress, sessionRef, setError]);

  /**
   * Continues from the shipping step to the final review step.
   *
   * @returns Nothing.
   */
  const continueFromShipping = useCallback((): void => {
    const currentSession = sessionRef.current;

    if (hasStartedSubmission(currentSession)) {
      return;
    }

    if (requiresAddress && !hasSelectedAddress(currentSession)) {
      setError("Please select a delivery address.");
      return;
    }

    if (requiresShipping) {
      if (!currentSession.selectedShippingMethodId) {
        setError("Please select a shipping method.");
        return;
      }

      if (!hasValidShippingMethod(currentSession, shippingMethods)) {
        setError("The selected shipping method is no longer available.");
        return;
      }
    }

    setError(null);

    commitSession({
      ...currentSession,
      currentStep: 3,
    });
  }, [
    commitSession,
    requiresAddress,
    requiresShipping,
    sessionRef,
    setError,
    shippingMethods,
  ]);

  return {
    goToStep,
    continueFromAddress,
    continueFromShipping,
  };
}
