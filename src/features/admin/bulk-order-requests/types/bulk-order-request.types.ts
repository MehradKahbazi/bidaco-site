import type {
  BulkOrderDeliveryAddress,
  BulkOrderDeliveryShippingMethod,
} from "@/features/bulk-order-requests/types/bulk-order-delivery.types";

export type BulkOrderRequestStatus =
  | "AWAITING_PAYMENT"
  | "PAYMENT_UNDER_REVIEW"
  | "CONFIRMED"
  | "SHIPPED"
  | "DELIVERED"
  | "REJECTED"
  | "CANCELLED";

export type PaymentEvidenceStatus = "PENDING" | "VERIFIED" | "REJECTED";

export type PaymentEvidenceSource = "CUSTOMER" | "ADMIN";

/**
 * Represents the customer associated with a bulk order request.
 */
export interface BulkOrderRequestCustomer {
  id: number;
  firstName: string | null;
  lastName: string | null;
  mobile: string | null;
  email: string | null;
}

/**
 * Represents an administrator associated with a request action.
 */
export interface BulkOrderRequestAdmin {
  id: number;
  firstName: string | null;
  lastName: string | null;
}

/**
 * Represents a snapshot of one requested product variant.
 */
export interface BulkOrderRequestItem {
  id: number;
  productId: number;
  variantId: number | null;
  productName: string;
  sku: string;
  variantTitle: string | null;
  quantity: number;
  unitPrice: string;
  totalPrice: string;
}

/**
 * Represents a receipt image attached to payment evidence.
 */
export interface BulkOrderRequestReceiptMedia {
  id: number;
  path: string;
  mimeType: string | null;
}

/**
 * Represents one payment evidence record.
 */
export interface BulkOrderRequestPaymentEvidence {
  id: number;
  source: PaymentEvidenceSource;
  trackingNumber: string | null;
  receiptMediaId: number | null;
  receiptMedia: BulkOrderRequestReceiptMedia | null;
  description: string | null;
  status: PaymentEvidenceStatus;
  reviewedAt: string | null;
  reviewNote: string | null;
  createdAt: string;
  submittedBy: BulkOrderRequestAdmin;
  reviewedBy: BulkOrderRequestAdmin | null;
}

/**
 * Represents a bulk order request returned by the backend.
 */
export interface AdminBulkOrderRequest {
  id: number;
  requestNumber: string;
  status: BulkOrderRequestStatus;
  subtotal: string;
  customerNote: string | null;
  adminNote: string | null;
  rejectionReason: string | null;
  reviewedAt: string | null;
  createdAt: string;
  updatedAt: string;

  trackingNumber: string | null;
  shippedAt: string | null;
  deliveredAt: string | null;

  shippedBy: BulkOrderRequestAdmin | null;
  deliveredBy: BulkOrderRequestAdmin | null;

  customer: BulkOrderRequestCustomer;

  addressId: number | null;
  address: BulkOrderDeliveryAddress | null;

  shippingMethodId: number | null;
  shippingMethod: BulkOrderDeliveryShippingMethod | null;

  items: BulkOrderRequestItem[];
  paymentEvidences: BulkOrderRequestPaymentEvidence[];

  reviewedBy: BulkOrderRequestAdmin | null;
}

/**
 * Defines the standard administrative API response envelope.
 */
export interface BulkOrderRequestApiResponse<T> {
  success: boolean;
  data: T;
  meta: unknown | null;
}

/**
 * Defines the payload used to add payment evidence.
 */
export interface CreateBulkOrderPaymentEvidencePayload {
  trackingNumber?: string;
  receiptMediaId?: number;
  description?: string;
}

/**
 * Defines the payload used to review one payment evidence.
 */
export interface ReviewBulkOrderPaymentEvidencePayload {
  status: "VERIFIED" | "REJECTED";
  reviewNote?: string;
}

/**
 * Defines the payload used to reject a bulk order request.
 */
export interface RejectBulkOrderRequestPayload {
  reason: string;
}

/**
 * Defines shipment information submitted by an administrator.
 */
export interface ShipBulkOrderRequestPayload {
  trackingNumber?: string;
}
