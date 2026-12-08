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
  CheckoutPurchaseMode,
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

  /** Selected checkout purchase mode. */
  purchaseMode: CheckoutPurchaseMode;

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
 * Creates online and bulk checkout operations and processes online payment.
 *
 * @param props - Submission dependencies.
 * @returns Submission state and the submit action.
 *
 * @remarks
 * Successful operations are persisted independently. A retry therefore
 * continues from the first incomplete operation without recreating
 * successfully completed orders or bulk requests.
 */
export function useCheckoutSubmission({
  cartItems,
  addresses,
  shippingMethods,
  purchaseMode,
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
   * Submits the online order and bulk request, then processes online payment.
   */
  const submitCheckout = useCallback(async () => {
    if (isSubmittingRef.current || isRestoring) {
      return;
    }

    const currentSession = sessionRef.current;

    const items =
      currentSession.submission?.cartSnapshot ??
      currentSession.cartSnapshot ??
      cartItems;

    /**
     * ALL_BULK sends every cart item to the bulk request.
     * SPLIT preserves the standard online/bulk distribution.
     */
    const groups =
      purchaseMode === "ALL_BULK"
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
     * Address and shipping information are only required when creating
     * a new online order. Existing orders can continue to payment without
     * depending on the current availability of these selections.
     */
    const needsOnlineOrderCreation =
      groups.onlineItems.length > 0 && !currentSession.submission?.order;

    if (needsOnlineOrderCreation) {
      if (!currentSession.selectedAddressId) {
        setError("Please select a delivery address.");
        return;
      }

      if (!currentSession.selectedShippingMethodId) {
        setError("Please select a shipping method.");
        return;
      }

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
       */
      if (groups.onlineItems.length > 0 && !submission.order) {
        const cartFingerprint = await createCheckoutCartFingerprint(
          groups.onlineItems,
        );

        const order = await createCheckoutOrder({
          idempotencyKey: orderIdempotencyKey!,
          cartFingerprint,
          addressId: currentSession.selectedAddressId!,
          shippingMethodId: currentSession.selectedShippingMethodId!,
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
        const bulkRequest = await createCheckoutBulkRequest(
          groups.bulkItems.map((item) => ({
            variantId: item.variant.id,
            quantity: item.quantity,
          })),
          currentSession.customerNote || undefined,
          bulkRequestIdempotencyKey!,
          purchaseMode,
        );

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
    purchaseMode,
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
