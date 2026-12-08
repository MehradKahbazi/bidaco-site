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

  /** Available shipping methods. */
  shippingMethods: CheckoutShippingMethod[];

  /** Determines whether an online order requires a delivery address. */
  requiresAddress: boolean;

  /** Determines whether an online order requires a shipping method. */
  requiresShipping: boolean;

  /** Updates the shared checkout error state. */
  setError: (error: string | null) => void;
}

/**
 * Determines whether checkout submission has already started.
 *
 * @param session - Current checkout session.
 * @returns True when an order or bulk request submission has started.
 */
function hasStartedSubmission(session: CheckoutSession): boolean {
  return Boolean(
    session.submission?.order ||
    session.submission?.bulkRequest ||
    session.orderIdempotencyKey ||
    session.bulkRequestIdempotencyKey,
  );
}

/**
 * Validates the selected delivery address.
 *
 * @param session - Current checkout session.
 * @returns True when a delivery address has been selected.
 */
function hasSelectedAddress(session: CheckoutSession): boolean {
  return Boolean(session.selectedAddressId);
}

/**
 * Validates the selected shipping method.
 *
 * @param session - Current checkout session.
 * @param shippingMethods - Currently available shipping methods.
 * @returns True when the selected shipping method is available.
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
 * Delivery address and shipping method are required only when the
 * checkout contains online-order items.
 *
 * Bulk-only checkout can proceed without selecting either option.
 *
 * Navigation is locked after an order or bulk request submission starts
 * to prevent changing checkout information during submission recovery.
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
   * Updates the active checkout step after validating its prerequisites.
   *
   * @param nextStep - The requested checkout step.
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
   * Continues from the shipping step to the review step.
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
