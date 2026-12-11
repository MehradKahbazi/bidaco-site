import { clientApi } from "@/lib/api/client";

import type {
  AdminBulkOrderRequest,
  BulkOrderRequestApiResponse,
  CreateBulkOrderPaymentEvidencePayload,
  RejectBulkOrderRequestPayload,
  ReviewBulkOrderPaymentEvidencePayload,
  ShipBulkOrderRequestPayload,
} from "../types/bulk-order-request.types";

/**
 * Query keys for administrative bulk order requests.
 */
export const bulkOrderRequestKeys = {
  all: ["admin", "bulk-order-requests"] as const,
  lists: () => [...bulkOrderRequestKeys.all, "list"] as const,
  details: () => [...bulkOrderRequestKeys.all, "detail"] as const,
  detail: (requestId: number) =>
    [...bulkOrderRequestKeys.details(), requestId] as const,
};

/**
 * Retrieves all bulk order requests.
 *
 * @returns All requests with their related customer and payment information.
 */
export async function getAdminBulkOrderRequests(): Promise<
  AdminBulkOrderRequest[]
> {
  const response = await clientApi<
    BulkOrderRequestApiResponse<AdminBulkOrderRequest[]>
  >("/admin/bulk-order-requests");

  return response.data;
}

/**
 * Retrieves one bulk order request.
 *
 * @param requestId - Identifier of the requested bulk order.
 * @returns The request and its related information.
 */
export async function getAdminBulkOrderRequest(
  requestId: number,
): Promise<AdminBulkOrderRequest> {
  const response = await clientApi<
    BulkOrderRequestApiResponse<AdminBulkOrderRequest>
  >(`/admin/bulk-order-requests/${requestId}`);

  return response.data;
}

/**
 * Adds administrator-submitted payment evidence and an optional receipt image.
 *
 * @param requestId - Identifier of the target request.
 * @param payload - Tracking number, receipt file, and optional description.
 * @returns The created payment evidence.
 */
export async function addAdminBulkOrderPaymentEvidence(
  requestId: number,
  payload: CreateBulkOrderPaymentEvidencePayload & {
    receiptFile?: File;
  },
): Promise<AdminBulkOrderRequest["paymentEvidences"][number]> {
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

  const response = await clientApi<
    BulkOrderRequestApiResponse<
      AdminBulkOrderRequest["paymentEvidences"][number]
    >
  >(`/admin/bulk-order-requests/${requestId}/payment-evidence`, {
    method: "POST",
    body: formData,
  });

  return response.data;
}

/**
 * Reviews one payment evidence.
 *
 * @param requestId - Identifier of the parent request.
 * @param evidenceId - Identifier of the payment evidence.
 * @param payload - Verification or rejection decision.
 * @returns The updated payment evidence.
 */
export async function reviewAdminBulkOrderPaymentEvidence(
  requestId: number,
  evidenceId: number,
  payload: ReviewBulkOrderPaymentEvidencePayload,
): Promise<AdminBulkOrderRequest["paymentEvidences"][number]> {
  const response = await clientApi<
    BulkOrderRequestApiResponse<
      AdminBulkOrderRequest["paymentEvidences"][number]
    >
  >(`/admin/bulk-order-requests/${requestId}/payment-evidence/${evidenceId}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });

  return response.data;
}

/**
 * Confirms a bulk order request.
 *
 * @param requestId - Identifier of the request to confirm.
 * @returns The confirmed request.
 */
export async function confirmAdminBulkOrderRequest(
  requestId: number,
): Promise<AdminBulkOrderRequest> {
  const response = await clientApi<
    BulkOrderRequestApiResponse<AdminBulkOrderRequest>
  >(`/admin/bulk-order-requests/${requestId}/confirm`, {
    method: "PATCH",
  });

  return response.data;
}

/**
 * Rejects a bulk order request.
 *
 * @param requestId - Identifier of the request to reject.
 * @param payload - Required rejection reason.
 * @returns The rejected request.
 */
export async function rejectAdminBulkOrderRequest(
  requestId: number,
  payload: RejectBulkOrderRequestPayload,
): Promise<AdminBulkOrderRequest> {
  const response = await clientApi<
    BulkOrderRequestApiResponse<AdminBulkOrderRequest>
  >(`/admin/bulk-order-requests/${requestId}/reject`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });

  return response.data;
}

/**
 * Registers shipment of a confirmed bulk order request.
 *
 * @param requestId - Identifier of the request to ship.
 * @param payload - Optional carrier tracking number.
 * @returns The updated request.
 */
export async function shipAdminBulkOrderRequest(
  requestId: number,
  payload: ShipBulkOrderRequestPayload,
): Promise<AdminBulkOrderRequest> {
  const response = await clientApi<
    BulkOrderRequestApiResponse<AdminBulkOrderRequest>
  >(`/admin/bulk-order-requests/${requestId}/ship`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });

  return response.data;
}

/**
 * Marks a shipped bulk order request as delivered.
 *
 * @param requestId - Identifier of the request to deliver.
 * @returns The updated request.
 */
export async function deliverAdminBulkOrderRequest(
  requestId: number,
): Promise<AdminBulkOrderRequest> {
  const response = await clientApi<
    BulkOrderRequestApiResponse<AdminBulkOrderRequest>
  >(`/admin/bulk-order-requests/${requestId}/deliver`, {
    method: "PATCH",
  });

  return response.data;
}
