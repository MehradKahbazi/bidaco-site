import { Ban, CheckCircle2, Truck } from "lucide-react";

import { adminOrderStatusLabels } from "./order-details.constants";
import SectionCard from "./SectionCard";
import {
  getNextAdminOrderStatus,
  type AdminOrderStatus,
} from "../../types/admin-order-api.types";

/**
 * Defines the properties of the order status actions section.
 */
type OrderStatusActionsProps = {
  currentStatus: AdminOrderStatus;
  isUpdating: boolean;
  isCanceling: boolean;
  disabled: boolean;
  onAdvanceStatus: () => void;
  onCancelOrder: () => void;
};

/**
 * Renders the available administrative actions for an order.
 *
 * @param props - Current order status and mutation callbacks.
 * @returns Order status actions section.
 */
export default function OrderStatusActions({
  currentStatus,
  isUpdating,
  isCanceling,
  disabled,
  onAdvanceStatus,
  onCancelOrder,
}: OrderStatusActionsProps) {
  const nextStatus = getNextAdminOrderStatus(currentStatus);
  const canCancel = currentStatus === "PENDING";

  return (
    <SectionCard title="به‌روزرسانی وضعیت" icon={Truck}>
      <div className="space-y-4">
        <div>
          <label className="mb-2 block text-xs text-gray-500">
            وضعیت فعلی سفارش
          </label>

          <div className="rounded-xl border border-[#eae9e3] bg-gray-50 px-3 py-3 text-sm font-medium text-gray-700">
            {adminOrderStatusLabels[currentStatus]}
          </div>
        </div>

        {nextStatus ? (
          <button
            type="button"
            onClick={onAdvanceStatus}
            disabled={disabled}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#123f35] px-4 text-sm font-medium text-white transition hover:bg-[#1b5548] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <CheckCircle2 size={17} />

            {isUpdating
              ? "در حال ثبت..."
              : `تغییر وضعیت به ${adminOrderStatusLabels[nextStatus]}`}
          </button>
        ) : (
          <p className="rounded-xl bg-gray-50 px-3 py-3 text-xs leading-6 text-gray-500">
            برای این وضعیت، مرحله بعدی تعریف نشده است.
          </p>
        )}

        {canCancel && (
          <button
            type="button"
            onClick={onCancelOrder}
            disabled={disabled}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-red-200 px-4 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Ban size={17} />

            {isCanceling ? "در حال لغو..." : "لغو سفارش"}
          </button>
        )}
      </div>
    </SectionCard>
  );
}
