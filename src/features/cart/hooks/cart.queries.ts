"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  addCartItem,
  clearCart,
  getCart,
  removeCartItem,
  updateCartItem,
} from "../api/cart.api";

import type {
  AddCartItemPayload,
  ShoppingCart,
  UpdateCartItemPayload,
} from "../api/cart.api";

/**
 * Query keys used by the shopping cart API.
 *
 * Centralizing these keys ensures that all cart queries and mutations
 * operate on the same cached cart data.
 */
export const cartKeys = {
  all: ["cart"] as const,
  detail: () => [...cartKeys.all, "detail"] as const,
};

/**
 * Retrieves the authenticated customer's shopping cart.
 *
 * @param enabled Determines whether the query should execute automatically.
 * @returns TanStack Query result containing the shopping cart.
 */
export function useCart(enabled = true) {
  return useQuery({
    queryKey: cartKeys.detail(),
    queryFn: getCart,
    enabled,
    staleTime: 30 * 1000,
    retry: false,
  });
}

/**
 * Adds a product variant to the customer's shopping cart.
 *
 * The updated cart is stored in the query cache immediately after success.
 *
 * @returns Mutation for adding a cart item.
 */
export function useAddCartItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: AddCartItemPayload) => addCartItem(payload),

    onSuccess: (cart: ShoppingCart) => {
      queryClient.setQueryData(cartKeys.detail(), cart);
    },
  });
}

/**
 * Updates the total quantity of an existing cart item.
 *
 * @returns Mutation for updating a cart item.
 */
export function useUpdateCartItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      itemId,
      payload,
    }: {
      itemId: number;
      payload: UpdateCartItemPayload;
    }) => updateCartItem(itemId, payload),

    onSuccess: (cart: ShoppingCart) => {
      queryClient.setQueryData(cartKeys.detail(), cart);
    },
  });
}

/**
 * Removes one item from the customer's shopping cart.
 *
 * @returns Mutation for removing a cart item.
 */
export function useRemoveCartItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (itemId: number) => removeCartItem(itemId),

    onSuccess: (cart: ShoppingCart) => {
      queryClient.setQueryData(cartKeys.detail(), cart);
    },
  });
}

/**
 * Removes all items from the customer's shopping cart.
 *
 * @returns Mutation for clearing the cart.
 */
export function useClearCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: clearCart,

    onSuccess: (cart: ShoppingCart) => {
      queryClient.setQueryData(cartKeys.detail(), cart);
    },
  });
}
