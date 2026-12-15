"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { useCheckoutData } from "@/features/checkout/hooks/useCheckoutData";
import { useCheckoutSession } from "@/features/checkout/hooks/useCheckoutSession";
import { useCheckoutSelection } from "@/features/checkout/hooks/useCheckoutSelection";
import { useCheckoutNavigation } from "@/features/checkout/hooks/useCheckoutNavigation";
import { useCheckoutSubmission } from "@/features/checkout/hooks/useCheckoutSubmission";

import { splitCheckoutCartItems } from "@/features/checkout/utils/checkout.utils";

import type { CheckoutStep } from "@/features/checkout/types/checkout.types";
import type { CheckoutSubmission } from "@/features/checkout/types/checkout-session.types";
import { useCheckoutCoupon } from "./useCheckoutCoupon";

/**
 * Re-exports the checkout submission type for existing consumers.
 */
export type { CheckoutSubmission };

/**
 * Coordinates checkout data, session, selections, navigation, and submission.
 *
 * @returns Checkout state, derived data, and checkout actions.
 *
 * @remarks
 * Both SPLIT and ALL_BULK modes require a saved delivery address
 * and an active shipping method.
 *
 * SPLIT separates online-eligible and bulk-eligible cart lines.
 * ALL_BULK submits every cart line as a bulk request.
 */
export function useCheckout() {
  const [error, setError] = useState<string | null>(null);

  /**
   * Loads the data required by checkout.
   */
  const checkoutData = useCheckoutData();

  /**
   * Manages checkout session persistence and restoration.
   */
  const checkoutSession = useCheckoutSession();

  const { session, sessionRef, isRestoring, commitSession, resetSession } =
    checkoutSession;

  const {
    cartItems,
    addresses,
    shippingMethods,
    isCartLoading,
    isAddressesLoading,
    isShippingMethodsLoading,
    cartError,
    addressesError,
    shippingMethodsError,
    refreshCart,
    refreshCheckoutData,
  } = checkoutData;

  /**
   * Resets ALL_BULK mode when the current cart no longer contains
   * any item exceeding its maximum online order quantity.
   *
   * Reconciliation is skipped while cart data is loading, unavailable,
   * or checkout submission has already started.
   */
  useEffect(() => {
    if (isRestoring || isCartLoading || cartError) {
      return;
    }

    const currentSession = sessionRef.current;

    if (
      currentSession.purchaseMode !== "ALL_BULK" ||
      currentSession.checkoutIdempotencyKey ||
      currentSession.orderIdempotencyKey ||
      currentSession.bulkRequestIdempotencyKey ||
      currentSession.submission
    ) {
      return;
    }

    const hasBulkEligibleItems = cartItems.some(
      (item) => item.quantity > item.variant.maxOnlineOrderQuantity,
    );

    if (hasBulkEligibleItems) {
      return;
    }

    commitSession({
      ...currentSession,
      purchaseMode: "SPLIT",
    });
  }, [
    cartItems,
    cartError,
    isCartLoading,
    isRestoring,
    sessionRef,
    commitSession,
  ]);

  /**
   * Uses the original cart snapshot after submission has started.
   *
   * The live cart may have changed because successful checkout operations
   * can remove submitted items from the customer's cart.
   */
  const effectiveItems = useMemo(
    () => session.submission?.cartSnapshot ?? session.cartSnapshot ?? cartItems,
    [session.submission?.cartSnapshot, session.cartSnapshot, cartItems],
  );

  /**
   * Manages selected address, shipping method, purchase mode,
   * and customer note.
   */
  const checkoutSelection = useCheckoutSelection({
    session,
    sessionRef,
    cartItems: effectiveItems,
    addresses,
    shippingMethods,
    commitSession,
    setError,
  });

  /**
   * Splits the effective cart according to the selected purchase mode.
   *
   * In ALL_BULK mode, every cart item belongs to the bulk request.
   */
  const cartGroups = useMemo(() => {
    if (session.purchaseMode === "ALL_BULK") {
      return {
        onlineItems: [],
        bulkItems: effectiveItems,
      };
    }

    return splitCheckoutCartItems(effectiveItems);
  }, [effectiveItems, session.purchaseMode]);

  const onlineItems = cartGroups.onlineItems;
  const bulkItems = cartGroups.bulkItems;

  const hasOnlineItems = onlineItems.length > 0;
  const hasBulkItems = bulkItems.length > 0;
  const hasCartItems = effectiveItems.length > 0;

  const checkoutCartSignature = useMemo(
    () =>
      JSON.stringify({
        purchaseMode: session.purchaseMode,
        items: effectiveItems
          .map((item) => ({
            variantId: item.variant.id,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            totalPrice: item.totalPrice,
          }))
          .sort((a, b) => a.variantId - b.variantId),
      }),
    [effectiveItems, session.purchaseMode],
  );

  const checkoutCoupon = useCheckoutCoupon({
    session,
    sessionRef,
    purchaseMode: session.purchaseMode,
    hasOnlineItems,
    hasBulkItems,
    cartSignature: checkoutCartSignature,
    isRestoring,
    isCartLoading,
    commitSession,
    setError,
  });

  /**
   * Manages checkout step transitions.
   *
   * Address and shipping requirements are enabled for both purchase modes.
   */
  const checkoutNavigation = useCheckoutNavigation({
    sessionRef,
    commitSession,
    shippingMethods,
    setError,
    requiresAddress: true,
    requiresShipping: true,
  });

  /**
   * Manages order creation, bulk requests, and online payment.
   */
  const checkoutSubmission = useCheckoutSubmission({
    cartItems,
    addresses,
    shippingMethods,
    sessionRef,
    commitSession,
    refreshCart,
    isRestoring,
    setError,
  });

  /**
   * Determines whether all required checkout operations are complete.
   *
   * Online payment is required only when online items exist.
   * Bulk request creation is required only when bulk items exist.
   */
  const isComplete = useMemo(() => {
    if (!session.submission) {
      return false;
    }

    const onlineCompleted =
      !hasOnlineItems ||
      (Boolean(session.submission.order) &&
        session.submission.paymentCompleted);

    const bulkCompleted =
      !hasBulkItems || Boolean(session.submission.bulkRequest);

    return onlineCompleted && bulkCompleted;
  }, [session.submission, hasOnlineItems, hasBulkItems]);

  /**
   * Clears the current checkout session and returns to the initial state.
   */
  const resetCheckout = useCallback(() => {
    resetSession();
    setError(null);
  }, [resetSession]);

  return {
    currentStep: session.currentStep as CheckoutStep,

    selectedAddressId: session.selectedAddressId,
    selectedShippingMethodId: session.selectedShippingMethodId,

    selectedAddress: checkoutSelection.selectedAddress,
    selectedShippingMethod: checkoutSelection.selectedShippingMethod,

    purchaseMode: checkoutSelection.purchaseMode,
    hasBulkEligibleItems: checkoutSelection.hasBulkEligibleItems,

    addresses,
    shippingMethods,

    cartItems,
    effectiveItems,

    cartGroups,
    onlineItems,
    bulkItems,

    hasOnlineItems,
    hasBulkItems,
    hasCartItems,

    /**
     * Delivery address is mandatory in both SPLIT and ALL_BULK modes.
     */
    requiresAddress: true,

    /**
     * Shipping method is mandatory in both SPLIT and ALL_BULK modes.
     */
    requiresShipping: true,

    customerNote: session.customerNote,

    error,
    isSubmitting: checkoutSubmission.isSubmitting,
    isRestoring,

    submission: session.submission,

    isComplete,

    isCartLoading,
    isAddressesLoading,
    isShippingMethodsLoading,

    cartError,
    addressesError,
    shippingMethodsError,

    effectiveHasOnlineItems: hasOnlineItems,
    effectiveHasBulkItems: hasBulkItems,

    couponCode: checkoutCoupon.couponCode,
    couponPreview: checkoutCoupon.couponPreview,
    isValidatingCoupon: checkoutCoupon.isValidatingCoupon,
    applyCoupon: checkoutCoupon.applyCoupon,
    removeCoupon: checkoutCoupon.removeCoupon,

    goToStep: checkoutNavigation.goToStep,
    selectPurchaseMode: checkoutSelection.selectPurchaseMode,
    selectAddress: checkoutSelection.selectAddress,
    selectShippingMethod: checkoutSelection.selectShippingMethod,
    updateCustomerNote: checkoutSelection.updateCustomerNote,

    continueFromAddress: checkoutNavigation.continueFromAddress,
    continueFromShipping: checkoutNavigation.continueFromShipping,

    submitCheckout: checkoutSubmission.submitCheckout,

    refreshCart,
    refreshCheckoutData,
    resetCheckout,
  };
}
