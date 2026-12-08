/**
 * Supported payment lifecycle statuses.
 */
export type AdminPaymentStatus = "PENDING" | "SUCCESS" | "FAILED" | "REFUNDED";

/**
 * Supported payment processing methods.
 */
export type AdminPaymentMethod = "MANUAL" | "GATEWAY";

/**
 * Payment transaction event returned by the backend.
 */
export interface AdminPaymentTransaction {
  id: number;
  action: string;
  status: string | null;
  gatewayReference: string | null;
  note: string | null;
  createdAt: string;
}

/**
 * Administrative payment record.
 */
export interface AdminPayment {
  id: number;
  paymentMethod: AdminPaymentMethod;
  gateway: string | null;
  status: AdminPaymentStatus;
  amount: string;
  authority: string | null;
  transactionId: string | null;
  paidAt: string | null;
  createdAt: string;
  transactions: AdminPaymentTransaction[];
}

/**
 * Minimal payment record returned by the payment listing endpoint.
 */
export interface AdminPaymentListItem {
  id: number;
}

/**
 * Paginated administrative payment listing.
 */
export interface AdminPaymentsPage {
  items: AdminPaymentListItem[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

/**
 * Standard API response envelope.
 */
export interface AdminPaymentApiResponse<T> {
  success: boolean;
  data: T;
  meta: unknown | null;
}

/**
 * Persian labels for payment statuses.
 */
export const ADMIN_PAYMENT_STATUS_LABELS: Record<AdminPaymentStatus, string> = {
  PENDING: "در انتظار پرداخت",
  SUCCESS: "پرداخت موفق",
  FAILED: "پرداخت ناموفق",
  REFUNDED: "بازپرداخت شده",
};

/**
 * Tailwind styles for payment statuses.
 */
export const ADMIN_PAYMENT_STATUS_STYLES: Record<AdminPaymentStatus, string> = {
  PENDING: "bg-amber-50 text-amber-700",
  SUCCESS: "bg-emerald-50 text-emerald-700",
  FAILED: "bg-red-50 text-red-700",
  REFUNDED: "bg-slate-100 text-slate-600",
};

/**
 * Persian labels for payment methods.
 */
export const ADMIN_PAYMENT_METHOD_LABELS: Record<AdminPaymentMethod, string> = {
  MANUAL: "ثبت دستی",
  GATEWAY: "درگاه پرداخت",
};

/**
 * Persian labels for known payment gateways.
 */
export const ADMIN_PAYMENT_GATEWAY_LABELS: Record<string, string> = {
  TEST: "درگاه آزمایشی",
};

/**
 * Persian labels for known payment transaction actions.
 */
export const ADMIN_PAYMENT_TRANSACTION_LABELS: Record<string, string> = {
  INITIALIZE: "شروع فرایند پرداخت",
  VERIFY: "بررسی پرداخت",
  PAYMENT_SUCCEEDED: "پرداخت موفق",
  PAYMENT_FAILED: "پرداخت ناموفق",
  TEST_GATEWAY_PAYMENT_SUCCEEDED: "پرداخت آزمایشی موفق",
  REFUND: "بازپرداخت",
};

/**
 * Returns a readable label for a payment transaction action.
 *
 * @param action - Backend transaction action.
 * @returns Persian label or original action.
 */
export function getAdminPaymentTransactionLabel(action: string): string {
  return ADMIN_PAYMENT_TRANSACTION_LABELS[action] ?? action;
}
