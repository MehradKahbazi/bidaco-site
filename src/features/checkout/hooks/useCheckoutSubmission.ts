"use client";

import { useCallback, useRef, useState } from "react";

import {
  createCheckoutBulkRequest,
  createCheckoutOrder,
  processCheckoutTestPayment,
} from "@/features/checkout/api/checkout.api";

import {
  createCheckoutCartFingerprint,
  createIdempotencyKey,
  getCheckoutErrorMessage,
  splitCheckoutCartItems,
} from "@/features/checkout/utils/checkout.utils";

import type { CartItem } from "@/features/cart/api/cart.api";
import type { UserAddress } from "@/features/account/types/address.types";
import type { CheckoutShippingMethod } from "@/features/checkout/api/checkout.api";

import type {
  CheckoutSession,
  CheckoutSubmission,
} from "@/features/checkout/types/checkout-session.types";

interface UseCheckoutSubmissionProps {
  cartItems: CartItem[];
  addresses: UserAddress[];
  shippingMethods: CheckoutShippingMethod[];
  sessionRef: React.MutableRefObject<CheckoutSession>;
  commitSession: (session: CheckoutSession) => void;
  refreshCart: () => Promise<void>;
  isRestoring: boolean;
  setError: (error: string | null) => void;
}

/**
 * Determines whether checkout submission has already been initialized.
 *
 * @param session - Current checkout session.
 * @returns True when an idempotency key or submission snapshot exists.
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
 * Creates online and bulk checkout operations and processes online payment.
 *
 * @param props - Submission dependencies.
 * @returns Submission state and the submit action.
 *
 * @remarks
 * All operations belonging to one checkout share checkoutIdempotencyKey.
 * Each operation also retains its own idempotency key.
 *
 * Successful operations are persisted independently. A retry continues
 * from the first incomplete operation without duplicating completed work.
 */
export function useCheckoutSubmission({
  cartItems,
  addresses,
  shippingMethods,
  sessionRef,
  commitSession,
  refreshCart,
  isRestoring,
  setError,
}: UseCheckoutSubmissionProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isSubmittingRef = useRef(false);

  const submitCheckout = useCallback(async () => {
    if (isSubmittingRef.current || isRestoring) {
      return;
    }

    const currentSession = sessionRef.current;
    const submissionStarted = hasStartedSubmission(currentSession);

    const items =
      currentSession.submission?.cartSnapshot ??
      currentSession.cartSnapshot ??
      cartItems;

    const groups =
      currentSession.purchaseMode === "ALL_BULK"
        ? {
            onlineItems: [],
            bulkItems: items,
          }
        : splitCheckoutCartItems(items);

    if (items.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    if (groups.onlineItems.length === 0 && groups.bulkItems.length === 0) {
      setError("There are no valid items to submit.");
      return;
    }

    if (!currentSession.selectedAddressId) {
      setError("Please select a delivery address.");
      return;
    }

    if (!currentSession.selectedShippingMethodId) {
      setError("Please select a shipping method.");
      return;
    }

    if (!submissionStarted) {
      const addressExists = addresses.some(
        (address) => address.id === currentSession.selectedAddressId,
      );

      if (!addressExists) {
        setError("The selected delivery address is unavailable.");
        return;
      }

      const methodExists = shippingMethods.some(
        (method) => method.id === currentSession.selectedShippingMethodId,
      );

      if (!methodExists) {
        setError("The selected shipping method is unavailable.");
        return;
      }
    }

    isSubmittingRef.current = true;
    setIsSubmitting(true);
    setError(null);

    try {
      const checkoutIdempotencyKey =
        currentSession.checkoutIdempotencyKey ?? createIdempotencyKey();

      let orderIdempotencyKey = currentSession.orderIdempotencyKey;
      let bulkRequestIdempotencyKey = currentSession.bulkRequestIdempotencyKey;

      if (groups.onlineItems.length > 0 && !orderIdempotencyKey) {
        orderIdempotencyKey = createIdempotencyKey();
      }

      if (groups.bulkItems.length > 0 && !bulkRequestIdempotencyKey) {
        bulkRequestIdempotencyKey = createIdempotencyKey();
      }

      const cartSnapshot = currentSession.cartSnapshot ?? items;

      let submission: CheckoutSubmission = currentSession.submission ?? {
        order: null,
        bulkRequest: null,
        paymentCompleted: false,
        cartSnapshot,
      };

      commitSession({
        ...currentSession,
        checkoutIdempotencyKey,
        cartSnapshot,
        orderIdempotencyKey,
        bulkRequestIdempotencyKey,
        submission,
      });

      if (groups.onlineItems.length > 0 && !submission.order) {
        const cartFingerprint = await createCheckoutCartFingerprint(
          groups.onlineItems,
        );

        const order = await createCheckoutOrder({
          checkoutIdempotencyKey,
          idempotencyKey: orderIdempotencyKey!,
          cartFingerprint,
          addressId: currentSession.selectedAddressId,
          shippingMethodId: currentSession.selectedShippingMethodId,
          couponCode: currentSession.couponCode ?? undefined,
          customerNote: currentSession.customerNote || undefined,
        });

        submission = {
          ...submission,
          order,
        };

        commitSession({
          ...sessionRef.current,
          submission,
        });

        await refreshCart();
      }

      if (groups.bulkItems.length > 0 && !submission.bulkRequest) {
        const bulkRequest = await createCheckoutBulkRequest({
          purchaseMode: currentSession.purchaseMode,
          checkoutIdempotencyKey,
          addressId: currentSession.selectedAddressId,
          shippingMethodId: currentSession.selectedShippingMethodId,
          items: groups.bulkItems.map((item) => ({
            variantId: item.variant.id,
            quantity: item.quantity,
          })),
          couponCode: currentSession.couponCode ?? undefined,
          customerNote: currentSession.customerNote || undefined,
          idempotencyKey: bulkRequestIdempotencyKey!,
        });

        submission = {
          ...submission,
          bulkRequest,
        };

        commitSession({
          ...sessionRef.current,
          submission,
        });

        await refreshCart();
      }

      if (submission.order && !submission.paymentCompleted) {
        await processCheckoutTestPayment(submission.order.id);

        submission = {
          ...submission,
          paymentCompleted: true,
        };

        commitSession({
          ...sessionRef.current,
          submission,
        });

        await refreshCart();
      }

      setError(null);
    } catch (submitError) {
      const current = sessionRef.current;

      if (current.submission) {
        commitSession({
          ...current,
          submission: {
            ...current.submission,
            cartSnapshot:
              current.submission.cartSnapshot ?? current.cartSnapshot ?? items,
          },
        });
      }

      setError(getCheckoutErrorMessage(submitError));
      throw submitError;
    } finally {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  }, [
    addresses,
    cartItems,
    commitSession,
    isRestoring,
    refreshCart,
    sessionRef,
    setError,
    shippingMethods,
  ]);

  return {
    isSubmitting,
    submitCheckout,
  };
}
