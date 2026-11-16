export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "returned";

export type PaymentStatus = "pending" | "paid" | "failed" | "refunded";

export type OrderItem = {
  productId: string;
  productName: string;
  sku: string;
  quantity: number;
  price: number;
  image?: string;
};

export type OrderTimelineEvent = {
  id: string;
  title: string;
  description?: string;
  date: string;
  completed: boolean;
};

export type AdminOrder = {
  id: string;
  orderNumber: string;
  customer: {
    name: string;
    phone: string;
    email: string;
  };
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shippingCost: number;
  total: number;
  paymentMethod: string;
  paymentStatus: PaymentStatus;
  status: OrderStatus;
  shippingAddress: {
    receiver: string;
    province: string;
    city: string;
    address: string;
    postalCode: string;
    phone: string;
  };
  trackingCode?: string;
  note?: string;
  createdAt: string;
  updatedAt: string;
  timeline: OrderTimelineEvent[];
};
