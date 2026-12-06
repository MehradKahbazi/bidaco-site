import Link from "next/link";
import { ChevronLeft } from "lucide-react";

import OrderStatusBadge from "../OrderStatusBadge";

import {
  formatOrderDate,
  formatOrderPrice,
  getOrderCustomerName,
  getOrderItemQuantity,
} from "../../utils/order-formatters";
import type { AdminOrderApi } from "../../types/admin-order-api.types";
/**
 * Displays orders as responsive cards on small screens.
 *
 * @param props Orders returned by the administrative API.
 * @returns Mobile orders list.
 */
export default function OrdersTableMobile({
  orders,
}: {
  orders: AdminOrderApi[];
}) {
  return (
    <div className="divide-y divide-[#f0efe9] lg:hidden">
      {orders.map((order) => (
        <div key={order.id} className="space-y-3 p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-semibold text-[#123f35]">
                {order.orderNumber}
              </p>

              <p className="mt-1 text-xs text-gray-400">
                {formatOrderDate(order.createdAt)}
              </p>
            </div>

            <OrderStatusBadge status={order.status} />
          </div>

          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-gray-700">
                {getOrderCustomerName(
                  order.user.firstName,
                  order.user.lastName,
                  order.user.mobile,
                )}
              </p>

              <p className="mt-1 text-xs text-gray-400" dir="ltr">
                {order.user.mobile || "—"}
              </p>
            </div>

            <p className="text-sm font-bold text-[#123f35]">
              {formatOrderPrice(order.totalAmount)}
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-[#f0efe9] pt-3">
            <span className="text-xs text-gray-500">
              {getOrderItemQuantity(order.items).toLocaleString("fa-IR")} عدد
              کالا
            </span>

            <Link
              href={`/admin/orders/${order.id}`}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#edf4e9] px-3 py-2 text-xs font-medium text-[#123f35]"
            >
              مشاهده جزئیات
              <ChevronLeft size={14} />
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
