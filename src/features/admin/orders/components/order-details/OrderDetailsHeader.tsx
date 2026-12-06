import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";

import type { AdminOrderStatus } from "../../types/admin-order-api.types";
import {
  adminOrderStatusLabels,
  adminOrderStatusStyles,
} from "./order-details.constants";

/**
 * Defines the properties of the order details header.
 */
type OrderDetailsHeaderProps = {
  orderNumber: string;
  status: AdminOrderStatus;
  createdAt: string;
};

/**
 * Renders the order number, current status, creation date, and print action.
 *
 * @param props - Order header information.
 * @returns Order details page header.
 */
export default function OrderDetailsHeader({
  orderNumber,
  status,
  createdAt,
}: OrderDetailsHeaderProps) {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div className="flex items-start gap-3">
        <Link
          href="/admin/orders"
          className="mt-1 rounded-xl border border-[#eae9e3] p-2 text-gray-500 transition hover:bg-[#edf4e9] hover:text-[#123f35]"
          aria-label="بازگشت به سفارش‌ها"
        >
          <ArrowRight size={18} />
        </Link>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-bold text-[#123f35] sm:text-2xl">
              سفارش {orderNumber}
            </h1>

            <span
              className={`inline-flex rounded-full px-3 py-1.5 text-xs font-medium ${adminOrderStatusStyles[status]}`}
            >
              {adminOrderStatusLabels[status]}
            </span>
          </div>

          <p className="mt-1 text-sm text-gray-500">
            ثبت‌شده در {new Date(createdAt).toLocaleString("fa-IR")}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => window.print()}
        className="flex h-10 items-center justify-center gap-2 rounded-xl border border-[#eae9e3] px-4 text-sm text-gray-600 transition hover:bg-gray-50"
      >
        <ExternalLink size={16} />
        چاپ سفارش
      </button>
    </div>
  );
}
