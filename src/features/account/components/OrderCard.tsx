import Link from "next/link";
import { ArrowLeft, Package } from "lucide-react";

import type { AccountOrder } from "../types/account.types";
import OrderStatusBadge from "./OrderStatusBadge";

type OrderCardProps = {
  order: AccountOrder;
};

export default function OrderCard({ order }: OrderCardProps) {
  const formattedTotal = new Intl.NumberFormat("fa-IR").format(order.total);

  return (
    <article className="rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#edf4e9] text-[#123f35]">
            <Package size={22} />
          </div>

          <div>
            <p className="font-semibold text-gray-800">
              سفارش {order.orderNumber}
            </p>
            <p className="mt-1 text-sm text-gray-500">
              ثبت در تاریخ {order.createdAt}
            </p>
          </div>
        </div>

        <OrderStatusBadge status={order.status} />
      </div>

      <div className="my-4 grid grid-cols-2 gap-3 rounded-xl bg-[#fffefb] p-3 sm:flex sm:items-center sm:justify-between">
        <div>
          <p className="text-xs text-gray-500">تعداد اقلام</p>
          <p className="mt-1 text-sm font-medium text-gray-800">
            {new Intl.NumberFormat("fa-IR").format(order.itemCount)} قلم
          </p>
        </div>

        <div>
          <p className="text-xs text-gray-500">مبلغ سفارش</p>
          <p className="mt-1 text-sm font-bold text-[#123f35]">
            {formattedTotal} تومان
          </p>
        </div>
      </div>

      <div className="flex justify-end border-t border-[#eae9e3] pt-3">
        <Link
          href={`/account/orders/${order.id}`}
          className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-[#123f35] transition hover:bg-[#edf4e9]"
        >
          مشاهده جزئیات
          <ArrowLeft size={16} />
        </Link>
      </div>
    </article>
  );
}
