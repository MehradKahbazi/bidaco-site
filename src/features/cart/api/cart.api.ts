import { clientApi } from "@/lib/api/client";
import type { ApiResponse } from "@/lib/api/types";

/**
 * Product information attached to a cart variant.
 */
export interface CartProduct {
  /** Product database identifier. */
  id: number;
  /** Product display name. */
  name: string;
  /** Product URL slug. */
  slug: string;
}

/**
 * Variant information attached to a cart item.
 */
export interface CartVariant {
  /** Product variant database identifier. */
  id: number;
  /** Variant stock keeping unit. */
  sku: string;
  /** Current variant price. */
  price: number;
  /** Whether the variant is active. */
  active: boolean;
  /** Minimum quantity allowed for an order. */
  minOrderQuantity: number;
  /** Quantity increment applied to order quantity changes. */
  orderQuantityStep: number;
  /** Maximum quantity eligible for online payment. */
  maxOnlineOrderQuantity: number;
  /** Parent product information. */
  product: CartProduct;
}

/**
 * Represents one item stored in the customer's cart.
 */
export interface CartItem {
  /** Cart item database identifier. */
  id: number;
  /** Total quantity of this variant in the cart. */
  quantity: number;
  /** Unit price captured by the cart API. */
  unitPrice: number;
  /** Calculated line total. */
  totalPrice: number;
  /** Selected product variant. */
  variant: CartVariant;
}

/**
 * Summary values calculated by the backend.
 */
export interface CartSummary {
  /** Number of distinct cart lines. */
  totalItems: number;
  /** Sum of quantities across all cart lines. */
  totalQuantity: number;
  /** Sum of all cart line totals. */
  subtotal: number;
}

/**
 * Complete shopping cart returned by the backend.
 */
export interface ShoppingCart {
  /** Cart identifier, or null when the user has no persisted cart. */
  id: number | null;
  /** Items currently stored in the cart. */
  items: CartItem[];
  /** Backend-calculated cart summary. */
  summary: CartSummary;
}

/**
 * Payload used to add a variant to the cart.
 */
export interface AddCartItemPayload {
  /** Product variant identifier. */
  variantId: number;
  /** Quantity to add to the existing variant quantity. */
  quantity: number;
}

/**
 * Payload used to replace a cart item's total quantity.
 */
export interface UpdateCartItemPayload {
  /** New total quantity for the cart item. */
  quantity: number;
}

/**
 * Retrieves the authenticated customer's cart.
 *
 * @returns Current cart and its summary.
 */
export async function getCart(): Promise<ShoppingCart> {
  const response = await clientApi<ApiResponse<ShoppingCart>>("/cart");

  return response.data;
}

/**
 * Adds a product variant to the authenticated customer's cart.
 *
 * If the variant already exists, the backend increases its quantity.
 *
 * @param payload - Variant identifier and quantity to add.
 * @returns Updated cart.
 */
export async function addCartItem(
  payload: AddCartItemPayload,
): Promise<ShoppingCart> {
  const response = await clientApi<ApiResponse<ShoppingCart>>("/cart/items", {
    method: "POST",
    body: JSON.stringify(payload),
  });

  return response.data;
}

/**
 * Replaces the total quantity of an existing cart item.
 *
 * @param itemId - Cart item identifier.
 * @param payload - New total quantity.
 * @returns Updated cart.
 */
export async function updateCartItem(
  itemId: number,
  payload: UpdateCartItemPayload,
): Promise<ShoppingCart> {
  const response = await clientApi<ApiResponse<ShoppingCart>>(
    `/cart/items/${itemId}`,
    {
      method: "PATCH",
      body: JSON.stringify(payload),
    },
  );

  return response.data;
}

/**
 * Removes one item from the authenticated customer's cart.
 *
 * @param itemId - Cart item identifier.
 * @returns Updated cart.
 */
export async function removeCartItem(itemId: number): Promise<ShoppingCart> {
  const response = await clientApi<ApiResponse<ShoppingCart>>(
    `/cart/items/${itemId}`,
    {
      method: "DELETE",
    },
  );

  return response.data;
}

/**
 * Removes all items from the authenticated customer's cart.
 *
 * @returns Empty cart.
 */
export async function clearCart(): Promise<ShoppingCart> {
  const response = await clientApi<ApiResponse<ShoppingCart>>("/cart", {
    method: "DELETE",
  });

  return response.data;
}
