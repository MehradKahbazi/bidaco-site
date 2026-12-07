/**
 * Order fulfillment statuses returned by the backend.
 */
export type CustomerOrderStatus =
  | "PENDING"
  | "CONFIRMED"
  | "PROCESSING"
  | "PACKED"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELED";

/**
 * Historical product information stored in an order item.
 */
export interface CustomerOrderItem {
  /** Order item identifier. */
  id: number;

  /** Original product identifier, when available. */
  productId: number | null;

  /** Original variant identifier, when available. */
  variantId: number | null;

  /** Product name captured at order creation. */
  productName: string;

  /** SKU captured at order creation. */
  sku: string;

  /** Variant title captured at order creation. */
  variantTitle: string | null;

  /** Purchased quantity. */
  quantity: number;

  /** Historical unit price as a decimal string. */
  unitPrice: string;

  /** Historical line total as a decimal string. */
  totalPrice: string;
}

/**
 * Immutable shipping address snapshot attached to an order.
 */
export interface CustomerOrderShippingAddress {
  /** Shipping address snapshot identifier. */
  id: number;

  /** Recipient full name. */
  receiverName: string;

  /** Recipient mobile number. */
  mobile: string;

  /** Province name. */
  province: string;

  /** City name. */
  city: string;

  /** Postal code. */
  postalCode: string;

  /** Complete address text. */
  address: string;
}

/**
 * Customer order returned by GET /orders/:orderId.
 *
 * @remarks
 * Payment and shipment information are intentionally excluded because
 * the customer order endpoint does not currently load those relations.
 */
export interface CustomerOrder {
  /** Numeric order identifier. */
  id: number;

  /** Human-readable order reference. */
  orderNumber: string;

  /** Current order fulfillment status. */
  status: CustomerOrderStatus;

  /** Items subtotal. */
  subtotal: string;

  /** Shipping amount. */
  shippingAmount: string;

  /** Discount amount. */
  discountAmount: string;

  /** Final payable amount. */
  totalAmount: string;

  /** Optional customer note. */
  note: string | null;

  /** Order confirmation timestamp. */
  confirmedAt: string | null;

  /** Shipment timestamp. */
  shippedAt: string | null;

  /** Delivery timestamp. */
  deliveredAt: string | null;

  /** Cancellation timestamp. */
  canceledAt: string | null;

  /** Order creation timestamp. */
  createdAt: string;

  /** Last update timestamp. */
  updatedAt: string;

  /** Historical order items. */
  items: CustomerOrderItem[];

  /** Historical delivery address, when available. */
  shippingAddress: CustomerOrderShippingAddress | null;
}

/**
 * Standard API response envelope.
 */
export interface CustomerOrderApiResponse<T> {
  /** Indicates whether the request succeeded. */
  success: boolean;

  /** Returned response data. */
  data: T;

  /** Optional API metadata. */
  meta: unknown | null;
}

/**
 * Persian labels for customer order statuses.
 */
export const CUSTOMER_ORDER_STATUS_LABELS: Record<CustomerOrderStatus, string> =
  {
    PENDING: "در انتظار پرداخت",
    CONFIRMED: "تأیید شده",
    PROCESSING: "در حال آماده‌سازی",
    PACKED: "بسته‌بندی شده",
    SHIPPED: "ارسال شده",
    DELIVERED: "تحویل شده",
    CANCELED: "لغو شده",
  };

/**
 * Tailwind classes for customer order status badges.
 */
export const CUSTOMER_ORDER_STATUS_STYLES: Record<CustomerOrderStatus, string> =
  {
    PENDING: "bg-amber-50 text-amber-700",
    CONFIRMED: "bg-blue-50 text-blue-700",
    PROCESSING: "bg-indigo-50 text-indigo-700",
    PACKED: "bg-cyan-50 text-cyan-700",
    SHIPPED: "bg-violet-50 text-violet-700",
    DELIVERED: "bg-emerald-50 text-emerald-700",
    CANCELED: "bg-red-50 text-red-700",
  };
