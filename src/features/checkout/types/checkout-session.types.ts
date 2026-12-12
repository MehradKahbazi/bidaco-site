import type { CartItem } from "@/features/cart/api/cart.api";
import type {
  CheckoutBulkOrderRequest,
  CheckoutOrder,
} from "@/features/checkout/api/checkout.api";
import type { CheckoutStep } from "@/features/checkout/types/checkout.types";

/**
 * Defines the available checkout purchase modes.
 *
 * SPLIT:
 * Separates online-eligible items from bulk-request items.
 *
 * ALL_BULK:
 * Submits all cart items as one bulk order request.
 */
export type CheckoutPurchaseMode = "SPLIT" | "ALL_BULK";

/**
 * Represents the result of a checkout submission.
 */
export interface CheckoutSubmission {
  /** Successfully created online order, when applicable. */
  order: CheckoutOrder | null;

  /** Successfully created bulk request, when applicable. */
  bulkRequest: CheckoutBulkOrderRequest | null;

  /** Whether the online order payment has been completed. */
  paymentCompleted: boolean;

  /** Original cart snapshot captured before checkout submission. */
  cartSnapshot: CartItem[];
}

/**
 * Represents the checkout state persisted in session storage.
 */
export interface CheckoutSession {
  /** Currently active checkout step. */
  currentStep: CheckoutStep;

  /** Selected checkout purchase mode. */
  purchaseMode: CheckoutPurchaseMode;

  /** Selected delivery address identifier. */
  selectedAddressId: number | null;

  /** Selected shipping method identifier. */
  selectedShippingMethodId: number | null;

  /** Optional note submitted with checkout operations. */
  customerNote: string;

  /** Coupon code selected for the online order. */
  couponCode: string | null;

  /** Idempotency key reserved for online order creation. */
  orderIdempotencyKey: string | null;

  /** Idempotency key reserved for bulk request creation. */
  bulkRequestIdempotencyKey: string | null;

  /** Original cart snapshot captured for this checkout session. */
  cartSnapshot: CartItem[] | null;

  /** Results of checkout operations completed so far. */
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
    orderIdempotencyKey: null,
    bulkRequestIdempotencyKey: null,
    cartSnapshot: null,
    submission: null,
  };
}

/**
 * Checks whether a value has the expected checkout session structure.
 *
 * Older sessions without couponCode remain compatible.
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

  return (
    isValidStep &&
    isValidPurchaseMode &&
    isValidCouponCode &&
    (session.selectedAddressId === null ||
      typeof session.selectedAddressId === "number") &&
    (session.selectedShippingMethodId === null ||
      typeof session.selectedShippingMethodId === "number") &&
    typeof session.customerNote === "string" &&
    (session.orderIdempotencyKey === null ||
      typeof session.orderIdempotencyKey === "string") &&
    (session.bulkRequestIdempotencyKey === null ||
      typeof session.bulkRequestIdempotencyKey === "string") &&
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
  };
}
