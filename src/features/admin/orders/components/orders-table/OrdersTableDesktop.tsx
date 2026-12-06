import Link from "next/link";

import OrderStatusBadge from "../OrderStatusBadge";

import {
  formatOrderDate,
  formatOrderPrice,
  getOrderCustomerName,
  getOrderItemQuantity,
} from "../../utils/order-formatters";
import type { AdminOrderApi } from "../../types/admin-order-api.types";
/**
 * Displays orders in a desktop table layout.
 *
 * @param props Orders returned by the administrative API.
 * @returns Desktop orders table.
 */
export default function OrdersTableDesktop({
  orders,
}: {
  orders: AdminOrderApi[];
}) {
  return (
    <div className="hidden overflow-x-auto lg:block">
      <table className="w-full min-w-[950px] text-right">
        <thead className="bg-[#fffefb] text-xs text-gray-500">
          <tr>
            <th className="px-5 py-4 font-medium">شماره سفارش</th>
            <th className="px-5 py-4 font-medium">مشتری</th>
            <th className="px-5 py-4 font-medium">تاریخ ثبت</th>
            <th className="px-5 py-4 font-medium">تعداد اقلام</th>
            <th className="px-5 py-4 font-medium">مبلغ کل</th>
            <th className="px-5 py-4 font-medium">وضعیت سفارش</th>
            <th className="px-5 py-4 font-medium">جزئیات</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-[#f0efe9]">
          {orders.map((order) => (
            <tr key={order.id} className="transition hover:bg-[#fffefb]">
              <td className="px-5 py-4">
                <span className="font-semibold text-[#123f35]">
                  {order.orderNumber}
                </span>
              </td>

              <td className="px-5 py-4">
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
              </td>

              <td className="px-5 py-4 text-sm text-gray-500">
                {formatOrderDate(order.createdAt)}
              </td>

              <td className="px-5 py-4 text-sm text-gray-600">
                {getOrderItemQuantity(order.items).toLocaleString("fa-IR")}
              </td>

              <td className="px-5 py-4 text-sm font-semibold text-gray-700">
                {formatOrderPrice(order.totalAmount)}
              </td>

              <td className="px-5 py-4">
                <OrderStatusBadge status={order.status} />
              </td>

              <td className="px-5 py-4">
                <Link
                  href={`/admin/orders/${order.id}`}
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-[#123f35] transition hover:bg-[#edf4e9]"
                >
                  مشاهده
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
