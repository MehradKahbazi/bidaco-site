/**
 * Order fulfillment statuses supported by the backend.
 */
export type AdminOrderStatus =
  | "PENDING"
  | "CONFIRMED"
  | "PROCESSING"
  | "PACKED"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELED";

/**
 * Shipment fulfillment statuses supported by the backend.
 */
export type AdminShipmentStatus =
  | "PENDING"
  | "PREPARING"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELED";

/**
 * Customer information returned with an administrative order.
 */
export interface AdminOrderApiCustomer {
  id: number;
  firstName: string | null;
  lastName: string | null;
  mobile: string | null;
  email: string | null;
}

/**
 * Product snapshot stored in an order item.
 */
export interface AdminOrderApiLineItem {
  id: number;
  productId: number | null;
  variantId: number | null;
  productName: string;
  sku: string;
  variantTitle: string | null;
  quantity: number;
  unitPrice: string;
  totalPrice: string;
}

/**
 * Delivery address snapshot stored with an order.
 */
export interface AdminOrderApiShippingAddress {
  id: number;
  receiverName: string;
  mobile: string;
  province: string;
  city: string;
  postalCode: string;
  address: string;
}

/**
 * Shipping method associated with an order shipment.
 */
export interface AdminOrderApiShippingMethod {
  id: number;
  name: string;
  price: string;
}

/**
 * Shipment information associated with an order.
 */
export interface AdminOrderApiShipment {
  id: number;
  status: AdminShipmentStatus;
  trackingNumber: string | null;
  shippedAt: string | null;
  deliveredAt: string | null;
  shippingMethod: AdminOrderApiShippingMethod;
}

/**
 * Administrative order returned by the backend.
 *
 * Shipment records are included in the order details endpoint,
 * but are intentionally omitted from the paginated listing endpoint.
 */
export interface AdminOrderApi {
  id: number;
  orderNumber: string;
  status: AdminOrderStatus;
  subtotal: string;
  shippingAmount: string;
  discountAmount: string;
  totalAmount: string;
  note: string | null;
  confirmedAt: string | null;
  shippedAt: string | null;
  deliveredAt: string | null;
  canceledAt: string | null;
  createdAt: string;
  updatedAt: string;
  user: AdminOrderApiCustomer;
  items: AdminOrderApiLineItem[];
  shippingAddress: AdminOrderApiShippingAddress | null;
  shipments?: AdminOrderApiShipment[];
}

/**
 * Standard API response envelope.
 */
export interface AdminOrderApiResponse<T> {
  success: boolean;
  data: T;
  meta: unknown | null;
}

/**
 * Labels used for displaying backend order statuses.
 */
export const ADMIN_ORDER_STATUS_LABELS: Record<AdminOrderStatus, string> = {
  PENDING: "در انتظار پرداخت",
  CONFIRMED: "تأیید شده",
  PROCESSING: "در حال پردازش",
  PACKED: "بسته‌بندی شده",
  SHIPPED: "ارسال شده",
  DELIVERED: "تحویل شده",
  CANCELED: "لغو شده",
};

/**
 * Tailwind styles used for order status badges.
 */
export const ADMIN_ORDER_STATUS_STYLES: Record<AdminOrderStatus, string> = {
  PENDING: "bg-amber-50 text-amber-700",
  CONFIRMED: "bg-blue-50 text-blue-700",
  PROCESSING: "bg-indigo-50 text-indigo-700",
  PACKED: "bg-cyan-50 text-cyan-700",
  SHIPPED: "bg-violet-50 text-violet-700",
  DELIVERED: "bg-emerald-50 text-emerald-700",
  CANCELED: "bg-red-50 text-red-700",
};

/**
 * Returns the only forward transition currently allowed by the backend.
 *
 * Pending orders are intentionally excluded because their confirmation
 * must happen automatically after a successful online payment.
 *
 * @param status - Current order status.
 * @returns Next permitted status, or null when no admin transition exists.
 */
export function getNextAdminOrderStatus(
  status: AdminOrderStatus,
): AdminOrderStatus | null {
  const transitions: Partial<Record<AdminOrderStatus, AdminOrderStatus>> = {
    CONFIRMED: "PROCESSING",
    PROCESSING: "PACKED",
    PACKED: "SHIPPED",
    SHIPPED: "DELIVERED",
  };

  return transitions[status] ?? null;
}
