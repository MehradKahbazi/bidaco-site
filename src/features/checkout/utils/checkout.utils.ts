import type { CartItem } from "@/features/cart/api/cart.api";

/**
 * Represents the two mutually exclusive checkout groups.
 *
 * Each cart line is assigned to exactly one group. A line is never split
 * between online checkout and a bulk-order request.
 */
export interface CheckoutCartGroups {
  /** Cart lines eligible for online order creation. */
  onlineItems: CartItem[];

  /** Cart lines that exceed their variant's online purchase limit. */
  bulkItems: CartItem[];
}

/**
 * Splits cart lines according to each variant's online purchase limit.
 *
 * @param items - Cart lines to classify.
 * @returns Online-eligible and bulk-request cart lines.
 */
export function splitCheckoutCartItems(items: CartItem[]): CheckoutCartGroups {
  return items.reduce<CheckoutCartGroups>(
    (groups, item) => {
      if (item.quantity <= item.variant.maxOnlineOrderQuantity) {
        groups.onlineItems.push(item);
      } else {
        groups.bulkItems.push(item);
      }

      return groups;
    },
    {
      onlineItems: [],
      bulkItems: [],
    },
  );
}

/**
 * Extracts a readable error message from an unknown thrown value.
 *
 * @param error - Value thrown by an API request or application operation.
 * @returns A readable error message, or a generic fallback.
 */
export function getCheckoutErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message.trim()) {
    return error.message;
  }

  return "در انجام عملیات مشکلی پیش آمد. لطفاً دوباره تلاش کن.";
}

/**
 * Finds an address by its identifier.
 *
 * @param addresses - Available saved addresses.
 * @param selectedAddressId - Currently selected address identifier.
 * @returns The selected address, or null if it is unavailable.
 */
export function resolveCheckoutAddress<T extends { id: number }>(
  addresses: T[],
  selectedAddressId: number | null,
): T | null {
  if (selectedAddressId === null) {
    return null;
  }

  return addresses.find((address) => address.id === selectedAddressId) ?? null;
}
