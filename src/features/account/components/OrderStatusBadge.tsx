import type { OrderStatus } from "../types/account.types";

const statusConfig: Record<OrderStatus, { label: string; className: string }> =
  {
    pending: {
      label: "در انتظار پرداخت",
      className: "bg-amber-50 text-amber-700",
    },
    processing: {
      label: "در حال آماده‌سازی",
      className: "bg-blue-50 text-blue-700",
    },
    shipped: {
      label: "ارسال شده",
      className: "bg-violet-50 text-violet-700",
    },
    delivered: {
      label: "تحویل شده",
      className: "bg-emerald-50 text-emerald-700",
    },
    cancelled: {
      label: "لغو شده",
      className: "bg-red-50 text-red-700",
    },
  };

type OrderStatusBadgeProps = {
  status: OrderStatus;
};

export default function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <span
      className={`inline-flex w-fit items-center rounded-full px-3 py-1.5 text-xs font-medium ${config.className}`}
    >
      {config.label}
    </span>
  );
}
