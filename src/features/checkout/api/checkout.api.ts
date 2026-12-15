import { clientApi } from "@/lib/api/client";
import type { ApiResponse } from "@/lib/api/types";

/**
 * Represents a shipping method available during checkout.
 */
export interface CheckoutShippingMethod {
  /** Database identifier of the shipping method. */
  id: number;

  /** Display name of the shipping method. */
  name: string;

  /** Current shipping price returned by the backend. */
  price: string;
}

/**
 * Represents the coupon validation preview returned by the backend.
 */
export interface CheckoutCouponPreview {
  /** Database identifier of the validated coupon. */
  couponId: number;

  /** Normalized coupon code. */
  couponCode: string;

  /** Coupon calculation strategy. */
  type: "PERCENTAGE" | "FIXED";

  /** Configured coupon value. */
  value: string;

  /** Complete online order subtotal. */
  subtotal: string;

  /** Subtotal of products eligible for this coupon. */
  eligibleSubtotal: string;

  /** Calculated discount amount. */
  discountAmount: string;

  /** Online subtotal after applying the coupon, excluding shipping. */
  subtotalAfterDiscount: string;
  /** Discount allocated to online-eligible items. */
  retailDiscountAmount: string;

  /** Discount allocated to bulk-request items. */
  bulkDiscountAmount: string;
}

/**
 * Payload used to create an online order from the customer's cart.
 */
export interface CreateCheckoutOrderPayload {
  /** Client-generated UUID identifying this logical checkout attempt. */
  idempotencyKey: string;

  /** SHA-256 fingerprint of the online-eligible cart lines. */
  cartFingerprint: string;

  /** Identifier of the customer's saved delivery address. */
  addressId: number;

  /** Identifier of the selected shipping method. */
  shippingMethodId: number;

  /** Optional validated coupon code. */
  couponCode?: string;

  /** Optional note submitted with the order. */
  customerNote?: string;

  /** Shared identifier for the complete checkout. */
  checkoutIdempotencyKey: string;
}

/**
 * Represents the order information required by the checkout flow.
 */
export interface CheckoutOrder {
  /** Database identifier of the created order. */
  id: number;

  /** Human-readable order reference. */
  orderNumber: string;

  /** Current order lifecycle status. */
  status: string;

  /** Final payable amount represented as a decimal string. */
  totalAmount: string;
}

/**
 * Represents a created bulk order request.
 */
export interface CheckoutBulkOrderRequest {
  /** Database identifier of the bulk request. */
  id: number;

  /** Human-readable bulk request reference. */
  requestNumber: string;

  /** Current bulk request status. */
  status: string;

  /** Requested products subtotal. */
  subtotal: string;
}

/**
 * Represents the customer payment information returned by the backend.
 */
export interface CheckoutPaymentResult {
  /** Related order identifier. */
  orderId: number;

  /** Human-readable order reference. */
  orderNumber: string;

  /** Payment attempts associated with the order. */
  payments: Array<{
    /** Payment database identifier. */
    id: number;

    /** Payment method used for this attempt. */
    paymentMethod: string;

    /** Payment gateway identifier, when available. */
    gateway: string | null;

    /** Current payment status. */
    status: string;

    /** Payment amount. */
    amount: string;

    /** Successful payment timestamp, when available. */
    paidAt: string | null;
  }>;
}

/**
 * Payload used to create a bulk order request.
 */
export interface CreateCheckoutBulkRequestPayload {
  /** Checkout distribution mode. */
  purchaseMode: "SPLIT" | "ALL_BULK";

  /** Selected saved delivery address identifier. */
  addressId: number;

  /** Selected active shipping method identifier. */
  shippingMethodId: number;

  /** Requested cart items. */
  items: Array<{
    variantId: number;
    quantity: number;
  }>;

  /** Optional customer note. */
  customerNote?: string;

  /** Idempotency key identifying this logical request. */
  idempotencyKey: string;

  /** Shared identifier for the complete checkout. */
  checkoutIdempotencyKey: string;

  /** Optional validated coupon code. */
  couponCode?: string;
}

/**
 * Retrieves active shipping methods available during checkout.
 *
 * @returns Active shipping methods with their current prices.
 * @throws Error When the backend rejects the request.
 */
export async function getCheckoutShippingMethods(): Promise<
  CheckoutShippingMethod[]
> {
  const response = await clientApi<ApiResponse<CheckoutShippingMethod[]>>(
    "/orders/shipping-methods",
    {
      method: "GET",
    },
  );

  return response.data;
}

/**
 * Validates a coupon against the authenticated customer's complete checkout.
 *
 * @param code - Coupon code entered by the customer.
 * @param purchaseMode - Selected checkout purchase mode.
 * @returns Backend-calculated coupon preview with retail and bulk allocations.
 * @throws Error When the coupon is invalid or cannot be applied.
 */
export async function validateCheckoutCoupon(
  code: string,
  purchaseMode: "SPLIT" | "ALL_BULK",
): Promise<CheckoutCouponPreview> {
  const response = await clientApi<ApiResponse<CheckoutCouponPreview>>(
    "/discounts/validate",
    {
      method: "POST",
      body: JSON.stringify({
        code,
        purchaseMode,
      }),
    },
  );

  return response.data;
}

/**
 * Creates an online order from eligible items in the customer's cart.
 *
 * @param payload - Idempotency data, delivery information, coupon code,
 * and optional customer note.
 * @returns The created order.
 * @throws Error When the backend rejects the order creation request.
 *
 * @remarks
 * The backend recalculates the cart fingerprint, coupon discount,
 * and shipping price. Client-provided prices are never trusted.
 */
export async function createCheckoutOrder(
  payload: CreateCheckoutOrderPayload,
): Promise<CheckoutOrder> {
  const response = await clientApi<ApiResponse<CheckoutOrder>>("/orders", {
    method: "POST",
    body: JSON.stringify(payload),
  });

  return response.data;
}

/**
 * Creates a bulk order request from the selected cart items.
 *
 * @param payload - Bulk request data, delivery information, and idempotency key.
 * @returns The created bulk order request.
 * @throws Error When the backend rejects the bulk request.
 */
export async function createCheckoutBulkRequest(
  payload: CreateCheckoutBulkRequestPayload,
): Promise<CheckoutBulkOrderRequest> {
  const response = await clientApi<ApiResponse<CheckoutBulkOrderRequest>>(
    "/bulk-order-requests",
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
  );

  return response.data;
}

/**
 * Processes a test gateway payment for a newly created order.
 *
 * @param orderId - Identifier of the order to pay.
 * @returns Payment information returned by the backend.
 * @throws Error When payment processing fails or test mode is disabled.
 *
 * @remarks
 * The request is sent through the same-origin Storefront BFF route.
 */
export async function processCheckoutTestPayment(
  orderId: number,
): Promise<CheckoutPaymentResult> {
  const response = await clientApi<ApiResponse<CheckoutPaymentResult>>(
    `/orders/${orderId}/test`,
    {
      method: "POST",
    },
  );

  return response.data;
}
