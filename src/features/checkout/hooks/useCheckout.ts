"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";

import { useCart, cartKeys } from "@/features/cart/hooks/cart.queries";
import { useAddresses } from "@/features/account/hooks/addresses.queries";

import {
  createCheckoutBulkRequest,
  createCheckoutOrder,
  processCheckoutTestPayment,
} from "@/features/checkout/api/checkout.api";

import {
  getCheckoutErrorMessage,
  resolveCheckoutAddress,
  splitCheckoutCartItems,
} from "@/features/checkout/utils/checkout.utils";

import type { CartItem } from "@/features/cart/api/cart.api";
import type {
  CheckoutBulkOrderRequest,
  CheckoutOrder,
} from "@/features/checkout/api/checkout.api";
import type { CheckoutStep } from "@/features/checkout/types/checkout.types";

const CHECKOUT_SESSION_KEY = "bidaco:checkout:submission:v1";
const ORDER_IDEMPOTENCY_KEY = "bidaco:checkout:order-idempotency:v1";
const BULK_IDEMPOTENCY_KEY = "bidaco:checkout:bulk-idempotency:v1";

/**
 * Stores successful checkout operations and the original cart snapshot.
 *
 * @remarks
 * This state is persisted in sessionStorage so a page refresh does not lose
 * successful operation identifiers or the cart snapshot needed to resume.
 */
export interface CheckoutSubmission {
  /** Successfully created online order, if online items existed. */
  order: CheckoutOrder | null;

  /** Successfully created bulk request, if bulk items existed. */
  bulkRequest: CheckoutBulkOrderRequest | null;

  /** Indicates whether the online order's test payment succeeded. */
  paymentCompleted: boolean;

  /** Original cart snapshot retained after cart invalidation. */
  cartSnapshot: CartItem[] | null;

  /** Address identifier captured when this checkout attempt started. */
  addressId: number | null;

  /** Customer note captured when this checkout attempt started. */
  customerNote: string;
}

/**
 * Removes a checkout session entry without allowing storage errors to escape.
 *
 * @param key Session storage key to remove.
 * @returns Nothing.
 */
function safelyRemoveSessionItem(key: string): void {
  try {
    sessionStorage.removeItem(key);
  } catch {
    // Storage may be unavailable; cleanup must not mask the original error.
  }
}

/**
 * Restores a previously persisted checkout submission from this tab session.
 *
 * @returns The stored submission, or null when no valid submission exists.
 */
function readCheckoutSubmission(): CheckoutSubmission | null {
  try {
    const rawValue = sessionStorage.getItem(CHECKOUT_SESSION_KEY);

    if (!rawValue) {
      return null;
    }

    const parsedValue: unknown = JSON.parse(rawValue);

    if (
      typeof parsedValue !== "object" ||
      parsedValue === null ||
      !("submission" in parsedValue)
    ) {
      safelyRemoveSessionItem(CHECKOUT_SESSION_KEY);
      return null;
    }

    const submission = parsedValue.submission;

    if (
      typeof submission !== "object" ||
      submission === null ||
      !("paymentCompleted" in submission) ||
      !("cartSnapshot" in submission) ||
      !("order" in submission) ||
      !("bulkRequest" in submission) ||
      !("addressId" in submission) ||
      !("customerNote" in submission)
    ) {
      safelyRemoveSessionItem(CHECKOUT_SESSION_KEY);
      return null;
    }

    return submission as CheckoutSubmission;
  } catch {
    safelyRemoveSessionItem(CHECKOUT_SESSION_KEY);
    return null;
  }
}

/**
 * Persists the current checkout submission for refresh recovery.
 *
 * @param submission Checkout state to persist.
 * @returns Nothing.
 * @throws Error when session storage is unavailable or cannot persist data.
 */
function persistCheckoutSubmission(submission: CheckoutSubmission): void {
  try {
    sessionStorage.setItem(
      CHECKOUT_SESSION_KEY,
      JSON.stringify({ version: 1, submission }),
    );
  } catch {
    throw new Error(
      "ذخیره اطلاعات بازیابی پرداخت امکان‌پذیر نیست. لطفاً تنظیمات مرورگر را بررسی و دوباره تلاش کن.",
    );
  }
}

/**
 * Returns the stable idempotency key for one checkout operation.
 *
 * @param storageKey Session storage key for the operation.
 * @returns Existing key or a newly generated UUID.
 * @throws Error when a stable key cannot be persisted.
 */
function getOrCreateIdempotencyKey(storageKey: string): string {
  const existingKey = sessionStorage.getItem(storageKey);

  if (existingKey) {
    return existingKey;
  }

  const newKey = crypto.randomUUID();

  sessionStorage.setItem(storageKey, newKey);

  return newKey;
}

/**
 * Clears persisted checkout recovery data after the complete flow succeeds.
 *
 * @returns Nothing.
 */
function clearCheckoutSession(): void {
  safelyRemoveSessionItem(CHECKOUT_SESSION_KEY);
  safelyRemoveSessionItem(ORDER_IDEMPOTENCY_KEY);
  safelyRemoveSessionItem(BULK_IDEMPOTENCY_KEY);
}

/**
 * Provides checkout data, state, validation, and submission operations.
 *
 * @returns Checkout state, query results, derived values, and event handlers.
 */
export function useCheckout() {
  const queryClient = useQueryClient();

  const cartQuery = useCart();
  const addressesQuery = useAddresses();

  const [currentStep, setCurrentStep] = useState<CheckoutStep>(1);
  const [selectedAddressId, setSelectedAddressId] = useState<number | null>(
    null,
  );
  const [customerNote, setCustomerNote] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isRestoring, setIsRestoring] = useState(true);
  const [submission, setSubmission] = useState<CheckoutSubmission | null>(null);

  const cartItems = cartQuery.data?.items ?? [];
  const addresses = addressesQuery.data ?? [];

  const cartGroups = useMemo(
    () => splitCheckoutCartItems(cartItems),
    [cartItems],
  );

  const selectedAddress = useMemo(
    () => resolveCheckoutAddress(addresses, selectedAddressId),
    [addresses, selectedAddressId],
  );

  const requiresAddress = cartGroups.onlineItems.length > 0;
  const hasOnlineItems = cartGroups.onlineItems.length > 0;
  const hasBulkItems = cartGroups.bulkItems.length > 0;

  const effectiveItems = submission?.cartSnapshot ?? cartItems;

  const effectiveGroups = useMemo(
    () => splitCheckoutCartItems(effectiveItems),
    [effectiveItems],
  );

  const effectiveHasOnlineItems = effectiveGroups.onlineItems.length > 0;
  const effectiveHasBulkItems = effectiveGroups.bulkItems.length > 0;

  useEffect(() => {
    let isCancelled = false;

    void Promise.resolve().then(() => {
      if (isCancelled) {
        return;
      }

      const restoredSubmission = readCheckoutSubmission();

      if (restoredSubmission) {
        setSubmission(restoredSubmission);
        setSelectedAddressId(restoredSubmission.addressId);
        setCustomerNote(restoredSubmission.customerNote);
        setCurrentStep(2);
      }

      setIsRestoring(false);
    });

    return () => {
      isCancelled = true;
    };
  }, []);

  /**
   * Moves the checkout to a requested step and clears the current error.
   *
   * @param step Destination checkout step.
   * @returns Nothing.
   */
  const goToStep = useCallback((step: CheckoutStep): void => {
    setError("");
    setCurrentStep(step);
  }, []);

  /**
   * Updates the selected saved delivery address.
   *
   * @param addressId Selected address identifier.
   * @returns Nothing.
   */
  const selectAddress = useCallback((addressId: number): void => {
    setSelectedAddressId(addressId);
    setError("");
  }, []);

  /**
   * Updates the optional customer note.
   *
   * @param value New note value.
   * @returns Nothing.
   */
  const updateCustomerNote = useCallback((value: string): void => {
    setCustomerNote(value);
  }, []);

  /**
   * Validates address requirements and advances to the review step.
   *
   * @returns Nothing.
   */
  const continueFromAddress = useCallback((): void => {
    if (requiresAddress && !selectedAddress) {
      setError("لطفاً آدرس تحویل سفارش را انتخاب کن.");
      return;
    }

    if (!hasOnlineItems && !hasBulkItems) {
      setError("سبد خرید خالی است.");
      return;
    }

    setError("");
    setCurrentStep(2);
  }, [hasBulkItems, hasOnlineItems, requiresAddress, selectedAddress]);

  /**
   * Invalidates the cached cart after a successful cart-consuming operation.
   *
   * @returns Promise resolved after cart invalidation.
   */
  const refreshCart = useCallback(async (): Promise<void> => {
    await queryClient.invalidateQueries({
      queryKey: cartKeys.detail(),
    });
  }, [queryClient]);

  /**
   * Creates the eligible order and bulk request, then processes test payment.
   *
   * @remarks
   * Both operation keys and the original cart snapshot are persisted before
   * network requests. Successful results are persisted immediately. If the
   * response is lost or the page refreshes, the same keys safely recover the
   * existing backend records instead of creating duplicates.
   *
   * @returns Promise resolved when all required operations succeed.
   * @throws Error when an API operation fails.
   */
  const submitCheckout = useCallback(async (): Promise<void> => {
    if (isSubmitting || isRestoring) {
      return;
    }

    const sourceItems = submission?.cartSnapshot ?? cartItems;
    const groups = splitCheckoutCartItems(sourceItems);

    if (groups.onlineItems.length === 0 && groups.bulkItems.length === 0) {
      setError("سبد خرید خالی است.");
      return;
    }

    const capturedAddressId =
      submission?.addressId ?? selectedAddress?.id ?? null;

    if (
      groups.onlineItems.length > 0 &&
      !submission?.order &&
      !capturedAddressId
    ) {
      setError("برای ثبت سفارش آنلاین، ابتدا آدرس تحویل را انتخاب کن.");
      setCurrentStep(1);
      return;
    }

    setIsSubmitting(true);
    setError("");

    let currentSubmission: CheckoutSubmission = submission ?? {
      order: null,
      bulkRequest: null,
      paymentCompleted: false,
      cartSnapshot: [...sourceItems],
      addressId: capturedAddressId,
      customerNote: customerNote.trim(),
    };

    try {
      const orderIdempotencyKey = getOrCreateIdempotencyKey(
        ORDER_IDEMPOTENCY_KEY,
      );

      const bulkIdempotencyKey =
        getOrCreateIdempotencyKey(BULK_IDEMPOTENCY_KEY);

      setSubmission(currentSubmission);
      persistCheckoutSubmission(currentSubmission);

      if (groups.onlineItems.length > 0 && !currentSubmission.order) {
        const order = await createCheckoutOrder({
          addressId: currentSubmission.addressId!,
          customerNote: currentSubmission.customerNote || undefined,
          idempotencyKey: orderIdempotencyKey,
        });

        currentSubmission = {
          ...currentSubmission,
          order,
          cartSnapshot: [...sourceItems],
        };

        setSubmission(currentSubmission);
        persistCheckoutSubmission(currentSubmission);
        await refreshCart();
      }

      if (groups.bulkItems.length > 0 && !currentSubmission.bulkRequest) {
        const bulkRequest = await createCheckoutBulkRequest(
          groups.bulkItems.map((item) => ({
            variantId: item.variant.id,
            quantity: item.quantity,
          })),
          currentSubmission.customerNote || undefined,
          bulkIdempotencyKey,
        );

        currentSubmission = {
          ...currentSubmission,
          bulkRequest,
          cartSnapshot: [...sourceItems],
        };

        setSubmission(currentSubmission);
        persistCheckoutSubmission(currentSubmission);
        await refreshCart();
      }

      if (currentSubmission.order && !currentSubmission.paymentCompleted) {
        await processCheckoutTestPayment(currentSubmission.order.id);

        currentSubmission = {
          ...currentSubmission,
          paymentCompleted: true,
        };

        setSubmission(currentSubmission);
        persistCheckoutSubmission(currentSubmission);
      }

      setSubmission(currentSubmission);
      clearCheckoutSession();
    } catch (caughtError) {
      setSubmission(currentSubmission);

      // Do not let a secondary storage error hide the original failure.
      try {
        persistCheckoutSubmission(currentSubmission);
      } catch {
        // The original request error remains the relevant checkout error.
      }

      setError(getCheckoutErrorMessage(caughtError));
      throw caughtError;
    } finally {
      setIsSubmitting(false);
    }
  }, [
    cartItems,
    customerNote,
    isRestoring,
    isSubmitting,
    refreshCart,
    selectedAddress,
    submission,
  ]);

  /**
   * Refetches the cart and saved addresses after a user-triggered retry.
   *
   * @returns Promise resolved when both queries have been refreshed.
   */
  const refreshCheckoutData = useCallback(async (): Promise<void> => {
    await Promise.all([cartQuery.refetch(), addressesQuery.refetch()]);
  }, [addressesQuery, cartQuery]);

  const isComplete =
    submission !== null &&
    (!effectiveHasOnlineItems ||
      (submission.order !== null && submission.paymentCompleted)) &&
    (!effectiveHasBulkItems || submission.bulkRequest !== null);

  return {
    currentStep,
    selectedAddressId,
    selectedAddress,
    addresses,
    cartItems,
    cartGroups,
    effectiveGroups,
    customerNote,
    error,
    isSubmitting,
    isRestoring,
    submission,
    isComplete,
    requiresAddress,
    hasOnlineItems,
    hasBulkItems,
    effectiveHasOnlineItems,
    effectiveHasBulkItems,
    isCartLoading: cartQuery.isLoading,
    isAddressesLoading: addressesQuery.isLoading,
    cartError: cartQuery.error,
    addressesError: addressesQuery.error,
    goToStep,
    selectAddress,
    updateCustomerNote,
    continueFromAddress,
    submitCheckout,
    refreshCheckoutData,
  };
}
