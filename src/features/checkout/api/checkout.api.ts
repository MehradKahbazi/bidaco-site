import { clientApi } from "@/lib/api/client";
import type { ApiResponse } from "@/lib/api/types";

/**
 * Payload used to create an online order from the customer's cart.
 */
export interface CreateCheckoutOrderPayload {
  /** Identifier of the customer's saved delivery address. */
  addressId: number;

  /** Optional note submitted with the order. */
  customerNote?: string;

  /** Stable UUID identifying this logical checkout attempt. */
  idempotencyKey: string;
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
 * Creates an online order from eligible items in the customer's cart.
 *
 * @param payload Delivery address, optional note, and idempotency key.
 * @returns Created order or existing order for the same key.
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
 * Creates a bulk order request from selected cart items.
 *
 * @param items Variant identifiers and exact cart quantities.
 * @param customerNote Optional customer note.
 * @param idempotencyKey Stable UUID for this checkout operation.
 * @returns Created request or existing request for the same key.
 */
export async function createCheckoutBulkRequest(
  items: Array<{
    variantId: number;
    quantity: number;
  }>,
  customerNote: string | undefined,
  idempotencyKey: string,
): Promise<CheckoutBulkOrderRequest> {
  const response = await clientApi<ApiResponse<CheckoutBulkOrderRequest>>(
    "/bulk-order-requests",
    {
      method: "POST",
      body: JSON.stringify({
        items,
        customerNote,
        idempotencyKey,
      }),
    },
  );

  return response.data;
}

/**
 * Processes a test gateway payment for an existing order.
 *
 * @param orderId Identifier of the order to pay.
 * @returns Payment information returned by the backend.
 *
 * @remarks
 * The backend already prevents duplicate successful payments for an order.
 * Test mode must be enabled through PAYMENT_TEST_MODE.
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
