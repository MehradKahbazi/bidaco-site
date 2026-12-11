import { clientApi } from "@/lib/api/client";

import type {
  CustomerBulkOrderApiResponse,
  CustomerBulkOrderRequest,
  SubmitCustomerBulkOrderEvidencePayload,
  UploadedCustomerReceipt,
} from "../types/bulk-order-request.types";

/**
 * Query keys for customer bulk order requests.
 */
export const customerBulkOrderKeys = {
  all: ["account", "bulk-order-requests"] as const,
  list: () => [...customerBulkOrderKeys.all, "list"] as const,
  detail: (requestId: number) =>
    [...customerBulkOrderKeys.all, "detail", requestId] as const,
};

/**
 * Retrieves the authenticated customer's bulk order requests.
 *
 * @returns Customer-owned bulk order requests.
 */
export async function getMyBulkOrderRequests(): Promise<
  CustomerBulkOrderRequest[]
> {
  const response = await clientApi<
    CustomerBulkOrderApiResponse<CustomerBulkOrderRequest[]>
  >("/bulk-order-requests");

  return response.data;
}

/**
 * Retrieves one bulk order request owned by the authenticated customer.
 *
 * @param requestId - Request identifier.
 * @returns The requested bulk order.
 */
export async function getMyBulkOrderRequest(
  requestId: number,
): Promise<CustomerBulkOrderRequest> {
  const response = await clientApi<
    CustomerBulkOrderApiResponse<CustomerBulkOrderRequest>
  >(`/bulk-order-requests/${requestId}`);

  return response.data;
}

/**
 * Submits payment evidence and an optional receipt image in one request.
 *
 * @param requestId - Request identifier.
 * @param payload - Payment evidence information and optional receipt file.
 * @returns Created payment evidence.
 */
export async function submitMyBulkOrderPaymentEvidence(
  requestId: number,
  payload: SubmitCustomerBulkOrderEvidencePayload & {
    receiptFile?: File;
  },
): Promise<unknown> {
  const formData = new FormData();

  if (payload.trackingNumber) {
    formData.append("trackingNumber", payload.trackingNumber);
  }

  if (payload.description) {
    formData.append("description", payload.description);
  }

  if (payload.receiptMediaId) {
    formData.append("receiptMediaId", String(payload.receiptMediaId));
  }

  if (payload.receiptFile) {
    formData.append("file", payload.receiptFile);
  }

  const response = await clientApi<CustomerBulkOrderApiResponse<unknown>>(
    `/bulk-order-requests/${requestId}/payment-evidence`,
    {
      method: "POST",
      body: formData,
    },
  );

  return response.data;
}

/**
 * Uploads a receipt image through the customer-specific endpoint.
 *
 * @param requestId - Request identifier.
 * @param file - Receipt image.
 * @returns Uploaded media information.
 */
export async function uploadMyBulkOrderReceipt(
  requestId: number,
  file: File,
): Promise<UploadedCustomerReceipt> {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(
    `/api/bulk-order-requests/${requestId}/payment-evidence/receipt`,
    {
      method: "POST",
      credentials: "same-origin",
      body: formData,
    },
  );

  const result = (await response.json().catch(() => null)) as
    | CustomerBulkOrderApiResponse<UploadedCustomerReceipt>
    | { message?: string }
    | null;

  if (!response.ok || !result || !("data" in result) || !result.data?.id) {
    throw new Error(
      result && "message" in result && result.message
        ? result.message
        : "آپلود تصویر رسید با خطا مواجه شد.",
    );
  }

  return result.data;
}

/**
 * Cancels a bulk order request owned by the authenticated customer.
 *
 * @param requestId - Identifier of the request to cancel.
 * @returns The cancelled bulk order request.
 */
export async function cancelMyBulkOrderRequest(
  requestId: number,
): Promise<CustomerBulkOrderRequest> {
  const response = await clientApi<
    CustomerBulkOrderApiResponse<CustomerBulkOrderRequest>
  >(`/bulk-order-requests/${requestId}/cancel`, {
    method: "PATCH",
  });

  return response.data;
}
