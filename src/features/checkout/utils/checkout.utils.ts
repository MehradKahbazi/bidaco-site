import type { CartItem } from "@/features/cart/api/cart.api";

/**
 * Represents the two mutually exclusive checkout groups.
 *
 * @remarks
 * Each cart line is assigned to exactly one group. A line is never split
 * between online checkout and a bulk order request.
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
 * Creates a deterministic SHA-256 fingerprint for online checkout cart lines.
 *
 * @param items - Online-eligible cart lines captured for this checkout attempt.
 * @returns A lowercase hexadecimal SHA-256 fingerprint.
 * @throws Error When the browser does not support the Web Crypto API.
 *
 * @remarks
 * The normalized payload intentionally contains only variant identifiers
 * and quantities. Prices and product information are always resolved by
 * the backend.
 *
 * Items are sorted by variant identifier to ensure that the fingerprint
 * does not depend on the order in which cart lines are returned.
 *
 * The normalization format must remain identical to the backend
 * OrdersService.createCartFingerprint implementation.
 */
export async function createCheckoutCartFingerprint(
  items: CartItem[],
): Promise<string> {
  if (!globalThis.crypto?.subtle) {
    throw new Error(
      "امکان اعتبارسنجی سبد خرید در این مرورگر وجود ندارد. لطفاً از مرورگر به‌روز و اتصال امن استفاده کن.",
    );
  }

  const normalizedItems = items
    .map((item) => ({
      variantId: item.variant.id,
      quantity: item.quantity,
    }))
    .sort((first, second) => first.variantId - second.variantId);

  const payload = JSON.stringify(normalizedItems);
  const encodedPayload = new TextEncoder().encode(payload);

  const digest = await globalThis.crypto.subtle.digest(
    "SHA-256",
    encodedPayload,
  );

  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

/**
 * Creates a UUID v4 idempotency key.
 *
 * @returns A unique idempotency key.
 * @throws Error When secure random generation is unavailable.
 */
export function createIdempotencyKey(): string {
  if (
    typeof globalThis.crypto === "undefined" ||
    typeof globalThis.crypto.getRandomValues !== "function"
  ) {
    throw new Error("Secure random generation is unavailable.");
  }

  const bytes = new Uint8Array(16);

  globalThis.crypto.getRandomValues(bytes);

  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;

  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0"));

  return [
    hex.slice(0, 4).join(""),
    hex.slice(4, 6).join(""),
    hex.slice(6, 8).join(""),
    hex.slice(8, 10).join(""),
    hex.slice(10, 16).join(""),
  ].join("-");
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
