"use client";

import { useCallback, useMemo } from "react";

import { resolveCheckoutAddress } from "@/features/checkout/utils/checkout.utils";

import type { CartItem } from "@/features/cart/api/cart.api";
import type {
  CheckoutPurchaseMode,
  CheckoutSession,
} from "@/features/checkout/types/checkout-session.types";
import type { UserAddress } from "@/features/account/types/address.types";
import type { CheckoutShippingMethod } from "@/features/checkout/api/checkout.api";

/**
 * Properties required to manage checkout selections.
 */
interface UseCheckoutSelectionProps {
  /** Current checkout session. */
  session: CheckoutSession;

  /** Mutable reference to the latest checkout session. */
  sessionRef: React.MutableRefObject<CheckoutSession>;

  /** Current cart items. */
  cartItems: CartItem[];

  /** Available customer addresses. */
  addresses: UserAddress[];

  /** Available shipping methods. */
  shippingMethods: CheckoutShippingMethod[];

  /** Persists a new checkout session. */
  commitSession: (session: CheckoutSession) => void;

  /** Updates the shared checkout error state. */
  setError: (error: string | null) => void;
}

/**
 * Determines whether checkout submission has started.
 *
 * @param session - Current checkout session.
 * @returns True when an idempotency key or submission snapshot exists.
 *
 * @remarks
 * Submission is considered started as soon as its idempotency keys
 * or submission snapshot are persisted. This also covers ALL_BULK,
 * where no online order is created.
 */
function hasStartedSubmission(session: CheckoutSession): boolean {
  return Boolean(
    session.orderIdempotencyKey ||
    session.bulkRequestIdempotencyKey ||
    session.submission,
  );
}

/**
 * Manages checkout purchase mode, address, shipping method,
 * and customer note selections.
 *
 * @param props - Selection dependencies.
 * @returns Selected entities, purchase mode availability, and selection actions.
 */
export function useCheckoutSelection({
  session,
  sessionRef,
  cartItems,
  addresses,
  shippingMethods,
  commitSession,
  setError,
}: UseCheckoutSelectionProps) {
  /**
   * Determines whether the cart contains at least one bulk-eligible line.
   */
  const hasBulkEligibleItems = useMemo(
    () =>
      cartItems.some(
        (item) => item.quantity > item.variant.maxOnlineOrderQuantity,
      ),
    [cartItems],
  );

  /**
   * Resolves the selected address from the latest address list.
   */
  const selectedAddress = useMemo(
    () => resolveCheckoutAddress(addresses, session.selectedAddressId),
    [addresses, session.selectedAddressId],
  );

  /**
   * Resolves the selected shipping method from the latest method list.
   */
  const selectedShippingMethod = useMemo(
    () =>
      shippingMethods.find(
        (method) => method.id === session.selectedShippingMethodId,
      ) ?? null,
    [shippingMethods, session.selectedShippingMethodId],
  );

  /**
   * Selects the checkout purchase mode.
   *
   * ALL_BULK is only available when at least one cart line exceeds
   * its maximum online order quantity.
   *
   * @param purchaseMode - Requested purchase mode.
   */
  const selectPurchaseMode = useCallback(
    (purchaseMode: CheckoutPurchaseMode) => {
      const currentSession = sessionRef.current;

      if (hasStartedSubmission(currentSession)) {
        return;
      }

      if (purchaseMode === "ALL_BULK" && !hasBulkEligibleItems) {
        setError(null);
        return;
      }

      if (currentSession.purchaseMode === purchaseMode) {
        return;
      }

      setError(null);

      commitSession({
        ...currentSession,
        purchaseMode,
      });
    },
    [commitSession, hasBulkEligibleItems, sessionRef, setError],
  );

  /**
   * Selects the checkout delivery address.
   *
   * @param addressId - Selected address identifier.
   */
  const selectAddress = useCallback(
    (addressId: number) => {
      const currentSession = sessionRef.current;

      if (hasStartedSubmission(currentSession)) {
        return;
      }

      const addressExists = addresses.some(
        (address) => address.id === addressId,
      );

      if (!addressExists) {
        return;
      }

      if (currentSession.selectedAddressId === addressId) {
        return;
      }

      setError(null);

      commitSession({
        ...currentSession,
        selectedAddressId: addressId,
      });
    },
    [addresses, commitSession, sessionRef, setError],
  );

  /**
   * Selects a shipping method for checkout.
   *
   * @param shippingMethodId - Selected shipping method identifier.
   */
  const selectShippingMethod = useCallback(
    (shippingMethodId: number) => {
      const currentSession = sessionRef.current;

      if (hasStartedSubmission(currentSession)) {
        return;
      }

      const methodExists = shippingMethods.some(
        (method) => method.id === shippingMethodId,
      );

      if (!methodExists) {
        return;
      }

      if (currentSession.selectedShippingMethodId === shippingMethodId) {
        return;
      }

      setError(null);

      commitSession({
        ...currentSession,
        selectedShippingMethodId: shippingMethodId,
      });
    },
    [shippingMethods, commitSession, sessionRef, setError],
  );

  /**
   * Updates the optional customer note.
   *
   * @param note - Customer note.
   */
  const updateCustomerNote = useCallback(
    (note: string) => {
      const currentSession = sessionRef.current;

      if (hasStartedSubmission(currentSession)) {
        return;
      }

      if (currentSession.customerNote === note) {
        return;
      }

      commitSession({
        ...currentSession,
        customerNote: note,
      });
    },
    [commitSession, sessionRef],
  );

  return {
    selectedAddress,
    selectedShippingMethod,

    hasBulkEligibleItems,
    purchaseMode: session.purchaseMode,

    selectPurchaseMode,
    selectAddress,
    selectShippingMethod,
    updateCustomerNote,
  };
}
