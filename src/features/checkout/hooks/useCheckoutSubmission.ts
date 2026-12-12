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

/**
 * Properties required to submit checkout operations.
 */
interface UseCheckoutSubmissionProps {
  /** Current cart items. */
  cartItems: CartItem[];

  /** Available customer addresses. */
  addresses: UserAddress[];

  /** Available shipping methods. */
  shippingMethods: CheckoutShippingMethod[];

  /** Latest checkout session reference. */
  sessionRef: React.MutableRefObject<CheckoutSession>;

  /** Persists a new checkout session. */
  commitSession: (session: CheckoutSession) => void;

  /** Invalidates the customer's cart query. */
  refreshCart: () => Promise<void>;

  /** Whether checkout session restoration is still in progress. */
  isRestoring: boolean;

  /** Updates the shared checkout error state. */
  setError: (error: string | null) => void;
}

/**
 * Determines whether a checkout submission has already been initialized.
 *
 * @param session - Current checkout session.
 * @returns True when an idempotency key or submission snapshot exists.
 *
 * @remarks
 * Once submission starts, delivery information is immutable.
 * The backend is responsible for validating persisted identifiers
 * during retries, including when frontend queries are unavailable.
 */
function hasStartedSubmission(session: CheckoutSession): boolean {
  return Boolean(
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
 * Successful operations are persisted independently. A retry therefore
 * continues from the first incomplete operation without recreating
 * successfully completed orders or bulk requests.
 *
 * Both checkout modes require a saved delivery address and an active
 * shipping method. ALL_BULK never creates an online order or payment.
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

  /**
   * Prevents multiple submissions before React applies the state update.
   */
  const isSubmittingRef = useRef(false);

  /**
   * Submits the online order and/or bulk request, then processes online payment.
   */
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

    /**
     * ALL_BULK sends every cart line to the bulk request.
     * SPLIT separates online-eligible and bulk-eligible cart lines.
     */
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

    /**
     * Delivery identifiers must always exist in the persisted session.
     */
    if (!currentSession.selectedAddressId) {
      setError("Please select a delivery address.");
      return;
    }

    if (!currentSession.selectedShippingMethodId) {
      setError("Please select a shipping method.");
      return;
    }

    /**
     * Before submission starts, validate selections against loaded data.
     *
     * During recovery, do not block retries because address or shipping
     * queries failed. The backend validates new operations and recognizes
     * previously completed operations through their idempotency keys.
     */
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

      /**
       * Persists idempotency keys and the original cart before API requests.
       */
      commitSession({
        ...currentSession,
        cartSnapshot,
        orderIdempotencyKey,
        bulkRequestIdempotencyKey,
        submission,
      });

      /**
       * Creates the online order only when it has not already been created.
       * This operation is skipped completely in ALL_BULK mode.
       */
      if (groups.onlineItems.length > 0 && !submission.order) {
        const cartFingerprint = await createCheckoutCartFingerprint(
          groups.onlineItems,
        );

        const order = await createCheckoutOrder({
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

      /**
       * Creates the bulk request only when it has not already been created.
       *
       * The original cart snapshot is used because online order creation
       * may already have removed online-eligible items from the live cart.
       */
      if (groups.bulkItems.length > 0 && !submission.bulkRequest) {
        const bulkRequest = await createCheckoutBulkRequest({
          purchaseMode: currentSession.purchaseMode,
          addressId: currentSession.selectedAddressId,
          shippingMethodId: currentSession.selectedShippingMethodId,
          items: groups.bulkItems.map((item) => ({
            variantId: item.variant.id,
            quantity: item.quantity,
          })),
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

      /**
       * Processes online payment only when an online order exists.
       *
       * The backend safely handles retries after an already successful
       * payment without creating another payment record.
       */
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
