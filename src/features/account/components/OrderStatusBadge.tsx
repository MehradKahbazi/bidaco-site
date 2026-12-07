import {
  CUSTOMER_ORDER_STATUS_LABELS,
  CUSTOMER_ORDER_STATUS_STYLES,
} from "../types/order.types";

import type { CustomerOrderStatus } from "../types/order.types";

/**
 * Props accepted by the customer order status badge.
 */
interface OrderStatusBadgeProps {
  /** Current backend order status. */
  status: CustomerOrderStatus;
}

/**
 * Displays a localized badge for the current order status.
 *
 * @param props - Badge properties.
 * @returns Styled order status badge.
 */
export default function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  return (
    <span
      className={`inline-flex w-fit items-center rounded-full px-3 py-1.5 text-xs font-medium ${CUSTOMER_ORDER_STATUS_STYLES[status]}`}
    >
      {CUSTOMER_ORDER_STATUS_LABELS[status]}
    </span>
  );
}
