export type OrderProduct = {
  id: string;
  name: string;
  description: string;
  quantity: number;
  unitPrice: number;
};

export type OrderDetailsData = {
  id: string;
  orderNumber: string;
  createdAt: string;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  paymentStatus: "paid" | "unpaid" | "refunded";
  paymentMethod: string;
  shippingMethod: string;
  trackingCode: string;
  recipient: {
    name: string;
    mobile: string;
    province: string;
    city: string;
    address: string;
    postalCode: string;
  };
  products: OrderProduct[];
  shippingCost: number;
  discount: number;
};

export const mockOrderDetails: OrderDetailsData = {
  id: "1001",
  orderNumber: "RG-1405-1001",
  createdAt: "۱۴۰۵/۰۷/۲۰ - ساعت ۱۴:۳۰",
  status: "processing",
  paymentStatus: "paid",
  paymentMethod: "پرداخت آنلاین",
  shippingMethod: "ارسال با پست",
  trackingCode: "",
  recipient: {
    name: "مهراد",
    mobile: "09120000000",
    province: "البرز",
    city: "کرج",
    address: "آدرس نمونه برای نمایش جزئیات سفارش",
    postalCode: "1234567890",
  },
  products: [
    {
      id: "p1",
      name: "کاغذ A4 کپی",
      description: "بسته ۵۰۰ برگی، گرماژ ۸۰",
      quantity: 2,
      unitPrice: 650000,
    },
    {
      id: "p2",
      name: "کاغذ تحریر",
      description: "سایز A4، گرماژ ۸۰",
      quantity: 2,
      unitPrice: 775000,
    },
  ],
  shippingCost: 80000,
  discount: 80000,
};
