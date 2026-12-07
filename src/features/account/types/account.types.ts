import type { CustomerOrderStatus } from "./order.types";

/**
 * Represents the status of an account order.
 */
export type OrderStatus = CustomerOrderStatus;

/**
 * Represents an order displayed in the customer's account.
 */
export type AccountOrder = {
  /** Unique order identifier. */
  id: number;

  /** Human-readable order number. */
  orderNumber: string;

  /** Order creation date. */
  createdAt: string;

  /** Total order amount in Toman. */
  total: number;

  /** Total number of ordered items. */
  itemCount: number;

  /** Current backend order status. */
  status: OrderStatus;
};
