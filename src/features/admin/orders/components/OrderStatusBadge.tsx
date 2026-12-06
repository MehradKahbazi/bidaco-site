import {
  ADMIN_ORDER_STATUS_LABELS,
  ADMIN_ORDER_STATUS_STYLES,
} from "../types/admin-order-api.types";

import type { AdminOrderStatus } from "../types/admin-order-api.types";

/**
 * Displays the localized status of an order.
 *
 * @param props - Order status to display.
 * @returns Styled order status badge.
 */
export default function OrderStatusBadge({
  status,
}: {
  status: AdminOrderStatus;
}) {
  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${ADMIN_ORDER_STATUS_STYLES[status]}`}
    >
      {ADMIN_ORDER_STATUS_LABELS[status]}
    </span>
  );
}
