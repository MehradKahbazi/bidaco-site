export type CustomerStatus = "active" | "inactive" | "blocked";

export type CustomerAddress = {
  id: string;
  title: string;
  receiver: string;
  province: string;
  city: string;
  address: string;
  postalCode: string;
  phone: string;
};

export type CustomerOrder = {
  id: string;
  orderNumber: string;
  total: number;
  status:
    | "pending"
    | "confirmed"
    | "processing"
    | "shipped"
    | "delivered"
    | "cancelled"
    | "returned";
  createdAt: string;
};

export type AdminCustomer = {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  status: CustomerStatus;
  createdAt: string;
  lastOrderAt?: string;
  totalOrders: number;
  totalSpent: number;
  addresses: CustomerAddress[];
  orders: CustomerOrder[];
  note?: string;
};
