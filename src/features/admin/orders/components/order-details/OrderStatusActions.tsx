import { Ban, CheckCircle2, CreditCard, Truck } from "lucide-react";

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
  trackingNumber: string;
  onTrackingNumberChange: (value: string) => void;
  isUpdating: boolean;
  isCanceling: boolean;
  disabled: boolean;
  onAdvanceStatus: () => void;
  onCancelOrder: () => void;
  canUpdate: boolean;
  canCancelOrder: boolean;
};

/**
 * Renders the available administrative actions for an order.
 *
 * @param props - Current order status, permissions, and mutation callbacks.
 * @returns Order status actions section.
 */
export default function OrderStatusActions({
  currentStatus,
  trackingNumber,
  onTrackingNumberChange,
  isUpdating,
  isCanceling,
  disabled,
  onAdvanceStatus,
  onCancelOrder,
  canUpdate,
  canCancelOrder,
}: OrderStatusActionsProps) {
  const nextStatus = getNextAdminOrderStatus(currentStatus);
  const canCancel = currentStatus === "PENDING" && canCancelOrder;
  const isDispatching = nextStatus === "SHIPPED";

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

        {canUpdate && isDispatching && (
          <div>
            <label
              htmlFor="order-tracking-number"
              className="mb-2 block text-xs font-medium text-gray-600"
            >
              کد رهگیری مرسوله
              <span className="mr-1 text-gray-400">(اختیاری)</span>
            </label>

            <input
              id="order-tracking-number"
              type="text"
              dir="ltr"
              value={trackingNumber}
              onChange={(event) => onTrackingNumberChange(event.target.value)}
              maxLength={150}
              placeholder="Tracking number"
              disabled={disabled}
              className="h-11 w-full rounded-xl border border-[#eae9e3] bg-white px-3 text-left text-sm outline-none transition placeholder:text-gray-300 focus:border-[#123f35] disabled:bg-gray-50"
            />

            <p className="mt-2 text-[11px] leading-5 text-gray-400">
              در صورت ارائه کد رهگیری توسط شرکت حمل‌ونقل، آن را اینجا وارد کن.
            </p>
          </div>
        )}

        {canUpdate && nextStatus ? (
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
        ) : currentStatus === "PENDING" && !canUpdate ? (
          <p className="rounded-xl bg-gray-50 px-3 py-3 text-xs leading-6 text-gray-500">
            شما مجوز تغییر وضعیت سفارش را ندارید.
          </p>
        ) : !nextStatus && currentStatus === "PENDING" ? (
          <div className="flex items-start gap-3 rounded-xl border border-amber-100 bg-amber-50 p-3">
            <CreditCard size={18} className="mt-0.5 shrink-0 text-amber-600" />

            <p className="text-xs leading-6 text-amber-800">
              سفارش پس از پرداخت موفق مشتری به‌صورت خودکار تأیید می‌شود. تأیید
              دستی از این بخش امکان‌پذیر نیست.
            </p>
          </div>
        ) : !nextStatus ? (
          <p className="rounded-xl bg-gray-50 px-3 py-3 text-xs leading-6 text-gray-500">
            این سفارش به وضعیت نهایی خود رسیده است و مرحله بعدی ندارد.
          </p>
        ) : null}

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
