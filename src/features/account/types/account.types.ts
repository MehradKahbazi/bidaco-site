export type OrderStatus =
  | "pending"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export type AccountOrder = {
  id: string;
  orderNumber: string;
  createdAt: string;
  total: number;
  itemCount: number;
  status: OrderStatus;
};
