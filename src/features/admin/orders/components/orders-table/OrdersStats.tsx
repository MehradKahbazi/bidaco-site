import { Clock3, ShoppingBag, Truck } from "lucide-react";

import type { LucideIcon } from "lucide-react";

interface OrdersStatCardProps {
  title: string;
  value: number;
  description: string;
  icon: LucideIcon;
  iconClass: string;
}

/**
 * Displays one order statistics card.
 *
 * @param props Card title, value, description, and icon.
 * @returns Order statistics card.
 */
function OrdersStatCard({
  title,
  value,
  description,
  icon: Icon,
  iconClass,
}: OrdersStatCardProps) {
  return (
    <div className="rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <p className="mt-2 text-2xl font-bold text-[#123f35]">
            {value.toLocaleString("fa-IR")}
          </p>
          <p className="mt-1 text-xs text-gray-400">{description}</p>
        </div>

        <div className={`rounded-xl p-3 ${iconClass}`}>
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

/**
 * Displays the order statistics for the current result page.
 *
 * @param props Total matching orders and current-page status counts.
 * @returns Responsive order statistics grid.
 */
export default function OrdersStats({
  totalOrders,
  pendingOrders,
  shippedOrders,
}: {
  totalOrders: number;
  pendingOrders: number;
  shippedOrders: number;
}) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
      <OrdersStatCard
        title="کل سفارش‌ها"
        value={totalOrders}
        description="تمام سفارش‌های ثبت‌شده"
        icon={ShoppingBag}
        iconClass="bg-[#edf4e9] text-[#123f35]"
      />

      <OrdersStatCard
        title="در انتظار تأیید"
        value={pendingOrders}
        description="در صفحه فعلی"
        icon={Clock3}
        iconClass="bg-amber-50 text-amber-600"
      />

      <OrdersStatCard
        title="سفارش‌های ارسال‌شده"
        value={shippedOrders}
        description="در صفحه فعلی"
        icon={Truck}
        iconClass="bg-violet-50 text-violet-600"
      />
    </div>
  );
}
