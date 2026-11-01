import type { AccountOrder } from "../types/account.types";

export const mockOrders: AccountOrder[] = [
  {
    id: "1001",
    orderNumber: "RG-1405-1001",
    createdAt: "۱۴۰۵/۰۷/۲۰",
    total: 2850000,
    itemCount: 4,
    status: "processing",
  },
  {
    id: "1002",
    orderNumber: "RG-1405-1002",
    createdAt: "۱۴۰۵/۰۷/۱۵",
    total: 1240000,
    itemCount: 2,
    status: "delivered",
  },
  {
    id: "1003",
    orderNumber: "RG-1405-1003",
    createdAt: "۱۴۰۵/۰۷/۱۰",
    total: 760000,
    itemCount: 1,
    status: "shipped",
  },
  {
    id: "1004",
    orderNumber: "RG-1405-1004",
    createdAt: "۱۴۰۵/۰۷/۰۵",
    total: 530000,
    itemCount: 3,
    status: "cancelled",
  },
  {
    id: "1005",
    orderNumber: "RG-1405-1005",
    createdAt: "۱۴۰۵/۰۷/۰۲",
    total: 980000,
    itemCount: 2,
    status: "pending",
  },
];
