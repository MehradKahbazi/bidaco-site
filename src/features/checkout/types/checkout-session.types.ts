import type { CartItem } from "@/features/cart/api/cart.api";
import type {
  CheckoutBulkOrderRequest,
  CheckoutOrder,
} from "@/features/checkout/api/checkout.api";
import type { CheckoutStep } from "@/features/checkout/types/checkout.types";

/**
 * Defines the available checkout purchase modes.
 *
 * SPLIT separates online-eligible items from bulk-request items.
 * ALL_BULK submits all cart items as one bulk order request.
 */
export type CheckoutPurchaseMode = "SPLIT" | "ALL_BULK";

/**
 * Represents the result of a checkout submission.
 */
export interface CheckoutSubmission {
  order: CheckoutOrder | null;
  bulkRequest: CheckoutBulkOrderRequest | null;
  paymentCompleted: boolean;
  cartSnapshot: CartItem[];
}

/**
 * Represents the checkout state persisted in session storage.
 */
export interface CheckoutSession {
  currentStep: CheckoutStep;
  purchaseMode: CheckoutPurchaseMode;
  selectedAddressId: number | null;
  selectedShippingMethodId: number | null;
  customerNote: string;
  couponCode: string | null;

  /** Shared idempotency key for all operations in this checkout. */
  checkoutIdempotencyKey: string | null;

  /** Idempotency key reserved for online order creation. */
  orderIdempotencyKey: string | null;

  /** Idempotency key reserved for bulk request creation. */
  bulkRequestIdempotencyKey: string | null;

  cartSnapshot: CartItem[] | null;
  submission: CheckoutSubmission | null;
}

/**
 * Creates an empty checkout session.
 *
 * @returns A fresh checkout session.
 */
export function createInitialCheckoutSession(): CheckoutSession {
  return {
    currentStep: 1,
    purchaseMode: "SPLIT",
    selectedAddressId: null,
    selectedShippingMethodId: null,
    customerNote: "",
    couponCode: null,
    checkoutIdempotencyKey: null,
    orderIdempotencyKey: null,
    bulkRequestIdempotencyKey: null,
    cartSnapshot: null,
    submission: null,
  };
}

/**
 * Checks whether a value has the expected checkout session structure.
 *
 * @param value - Parsed session storage value.
 * @returns Whether the value has a compatible session structure.
 */
function hasValidCheckoutSessionStructure(
  value: unknown,
): value is Partial<CheckoutSession> {
  if (!value || typeof value !== "object") {
    return false;
  }

  const session = value as Partial<CheckoutSession>;

  const isValidStep =
    session.currentStep === 1 ||
    session.currentStep === 2 ||
    session.currentStep === 3;

  const isValidPurchaseMode =
    session.purchaseMode === undefined ||
    session.purchaseMode === "SPLIT" ||
    session.purchaseMode === "ALL_BULK";

  const isValidCouponCode =
    session.couponCode === undefined ||
    session.couponCode === null ||
    typeof session.couponCode === "string";

  const isValidIdempotencyKey = (key: unknown) =>
    key === undefined || key === null || typeof key === "string";

  return (
    isValidStep &&
    isValidPurchaseMode &&
    isValidCouponCode &&
    isValidIdempotencyKey(session.checkoutIdempotencyKey) &&
    isValidIdempotencyKey(session.orderIdempotencyKey) &&
    isValidIdempotencyKey(session.bulkRequestIdempotencyKey) &&
    (session.selectedAddressId === null ||
      typeof session.selectedAddressId === "number") &&
    (session.selectedShippingMethodId === null ||
      typeof session.selectedShippingMethodId === "number") &&
    typeof session.customerNote === "string" &&
    (session.cartSnapshot === null || Array.isArray(session.cartSnapshot)) &&
    (session.submission === null ||
      (typeof session.submission === "object" &&
        session.submission !== null &&
        Array.isArray(session.submission.cartSnapshot) &&
        typeof session.submission.paymentCompleted === "boolean"))
  );
}

/**
 * Checks whether a session has the complete current structure.
 *
 * @param value - Parsed session storage value.
 * @returns Whether the value is a valid current checkout session.
 */
export function isValidCheckoutSession(
  value: unknown,
): value is CheckoutSession {
  return (
    hasValidCheckoutSessionStructure(value) &&
    (value.purchaseMode === "SPLIT" || value.purchaseMode === "ALL_BULK")
  );
}

/**
 * Restores a checkout session and migrates older stored sessions.
 *
 * @param value - Parsed session storage value.
 * @returns A normalized checkout session, or null if the value is invalid.
 */
export function restoreCheckoutSession(value: unknown): CheckoutSession | null {
  if (!hasValidCheckoutSessionStructure(value)) {
    return null;
  }

  return {
    ...createInitialCheckoutSession(),
    ...value,
    purchaseMode: value.purchaseMode ?? "SPLIT",
    couponCode: value.couponCode ?? null,
    checkoutIdempotencyKey: value.checkoutIdempotencyKey ?? null,
    orderIdempotencyKey: value.orderIdempotencyKey ?? null,
    bulkRequestIdempotencyKey: value.bulkRequestIdempotencyKey ?? null,
  };
}
