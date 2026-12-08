"use client";

import { useCallback, useMemo } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";

import { useCart, cartKeys } from "@/features/cart/hooks/cart.queries";
import { useAddresses } from "@/features/account/hooks/addresses.queries";

import { getCheckoutShippingMethods } from "@/features/checkout/api/checkout.api";

import type { CartItem } from "@/features/cart/api/cart.api";
import type { UserAddress } from "@/features/account/types/address.types";
import type { CheckoutShippingMethod } from "@/features/checkout/api/checkout.api";

/**
 * Stable empty arrays used to prevent unnecessary memo recalculations.
 */
const EMPTY_CART_ITEMS: CartItem[] = [];
const EMPTY_ADDRESSES: UserAddress[] = [];
const EMPTY_SHIPPING_METHODS: CheckoutShippingMethod[] = [];

/**
 * Retrieves and refreshes the data required by checkout.
 *
 * @returns Cart, address, and shipping data with loading and error states.
 */
export function useCheckoutData() {
  const queryClient = useQueryClient();

  const cartQuery = useCart();
  const addressesQuery = useAddresses();

  const shippingMethodsQuery = useQuery({
    queryKey: ["checkout", "shipping-methods"],
    queryFn: getCheckoutShippingMethods,
    staleTime: 60_000,
    retry: false,
  });

  /**
   * Stabilizes cart items across renders.
   */
  const cartItems = useMemo<CartItem[]>(
    () => cartQuery.data?.items ?? EMPTY_CART_ITEMS,
    [cartQuery.data?.items],
  );

  /**
   * Stabilizes saved addresses across renders.
   */
  const addresses = useMemo<UserAddress[]>(
    () => addressesQuery.data ?? EMPTY_ADDRESSES,
    [addressesQuery.data],
  );

  /**
   * Stabilizes shipping methods across renders.
   */
  const shippingMethods = useMemo<CheckoutShippingMethod[]>(
    () => shippingMethodsQuery.data ?? EMPTY_SHIPPING_METHODS,
    [shippingMethodsQuery.data],
  );

  /**
   * Invalidates the current customer's cart query.
   */
  const refreshCart = useCallback(async () => {
    await queryClient.invalidateQueries({
      queryKey: cartKeys.detail(),
    });
  }, [queryClient]);

  /**
   * Refetches all data required by the checkout page.
   */
  const refreshCheckoutData = useCallback(async () => {
    await Promise.all([
      cartQuery.refetch(),
      addressesQuery.refetch(),
      shippingMethodsQuery.refetch(),
    ]);
  }, [cartQuery.refetch, addressesQuery.refetch, shippingMethodsQuery.refetch]);

  return {
    cartItems,
    addresses,
    shippingMethods,

    isCartLoading: cartQuery.isLoading,
    isAddressesLoading: addressesQuery.isLoading,
    isShippingMethodsLoading: shippingMethodsQuery.isLoading,

    cartError: cartQuery.error,
    addressesError: addressesQuery.error,
    shippingMethodsError: shippingMethodsQuery.error,

    refreshCart,
    refreshCheckoutData,
  };
}
