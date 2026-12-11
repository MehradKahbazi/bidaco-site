import type {
  BulkOrderDeliveryAddress,
  BulkOrderDeliveryShippingMethod,
} from "@/features/bulk-order-requests/types/bulk-order-delivery.types";

export type CustomerBulkOrderRequestStatus =
  | "AWAITING_PAYMENT"
  | "PAYMENT_UNDER_REVIEW"
  | "CONFIRMED"
  | "SHIPPED"
  | "DELIVERED"
  | "REJECTED"
  | "CANCELLED";

export type CustomerPaymentEvidenceStatus = "PENDING" | "VERIFIED" | "REJECTED";

export interface CustomerBulkOrderRequestItem {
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

export interface CustomerBulkOrderReceiptMedia {
  id: number;
  path: string;
  mimeType: string | null;
}

export interface CustomerBulkOrderPaymentEvidence {
  id: number;
  source: "CUSTOMER" | "ADMIN";
  trackingNumber: string | null;
  receiptMediaId: number | null;
  receiptMedia: CustomerBulkOrderReceiptMedia | null;
  description: string | null;
  status: CustomerPaymentEvidenceStatus;
  reviewedAt: string | null;
  reviewNote: string | null;
  createdAt: string;
  submittedBy?: {
    id: number;
    firstName: string | null;
    lastName: string | null;
  };
}

export interface CustomerBulkOrderRequest {
  id: number;
  requestNumber: string;
  status: CustomerBulkOrderRequestStatus;
  subtotal: string;
  customerNote: string | null;
  rejectionReason: string | null;
  reviewedAt: string | null;
  createdAt: string;
  updatedAt: string;
  trackingNumber: string | null;
  shippedAt: string | null;
  deliveredAt: string | null;

  addressId: number | null;
  address: BulkOrderDeliveryAddress | null;

  shippingMethodId: number | null;
  shippingMethod: BulkOrderDeliveryShippingMethod | null;

  items: CustomerBulkOrderRequestItem[];
  paymentEvidences: CustomerBulkOrderPaymentEvidence[];
}

export interface CustomerBulkOrderApiResponse<T> {
  success: boolean;
  data: T;
  meta: unknown | null;
}

export interface SubmitCustomerBulkOrderEvidencePayload {
  trackingNumber?: string;
  receiptMediaId?: number;
  description?: string;
}

export interface UploadedCustomerReceipt {
  id: number;
  path: string;
}
