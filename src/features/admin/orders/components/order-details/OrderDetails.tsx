"use client";

import { useState } from "react";

import {
  useAdminOrder,
  useCancelAdminOrder,
  useUpdateAdminOrderStatus,
} from "../../hooks/admin-orders.queries";

import { getNextAdminOrderStatus } from "../../types/admin-order-api.types";

import OrderDetailsHeader from "./OrderDetailsHeader";
import OrderItemsSection from "./OrderItemsSection";
import OrderShippingSection from "./OrderShippingSection";
import OrderTimelineSection from "./OrderTimelineSection";
import OrderStatusActions from "./OrderStatusActions";
import OrderCustomerSection from "./OrderCustomerSection";
import OrderPaymentSection from "./OrderPaymentSection";
import OrderNote from "./OrderNote";
import { useAdminPermission } from "@/features/admin/contexts/AdminPermissionsContext";

/**
 * Defines the properties of the administrative order details page.
 */
interface OrderDetailsProps {
  /** Identifier of the order to retrieve. */
  orderId: number;
}

/**
 * Coordinates order data retrieval and administrative order actions.
 *
 * @param props - Order identifier.
 * @returns Complete administrative order details interface.
 */
export default function OrderDetails({ orderId }: OrderDetailsProps) {
  const [notice, setNotice] = useState("");
  const [trackingNumber, setTrackingNumber] = useState("");

  const {
    data: order,
    isLoading,
    isError,
    refetch,
    isRefetching,
  } = useAdminOrder(orderId);

  const updateStatusMutation = useUpdateAdminOrderStatus();
  const cancelOrderMutation = useCancelAdminOrder();

  const canUpdate = useAdminPermission("orders.update");
  const canCancel = useAdminPermission("orders.cancel");

  /**
   * Copies the supplied text to the clipboard and displays the result.
   *
   * @param value - Text to copy.
   * @returns Promise resolved after the copy attempt.
   */
  const copyText = async (value: string): Promise<void> => {
    try {
      await navigator.clipboard.writeText(value);
      setNotice("متن موردنظر کپی شد.");
    } catch {
      setNotice("امکان کپی کردن در این مرورگر وجود ندارد.");
    }
  };

  /**
   * Advances the order to its next permitted fulfillment status.
   *
   * The tracking number is submitted only when the order is being
   * dispatched. It is optional and trimmed before sending.
   *
   * @returns Promise resolved after the API mutation.
   */
  const updateStatus = async (): Promise<void> => {
    if (!order) {
      return;
    }

    const nextStatus = getNextAdminOrderStatus(order.status);

    if (!nextStatus) {
      return;
    }

    const normalizedTrackingNumber = trackingNumber.trim();

    try {
      await updateStatusMutation.mutateAsync({
        orderId,
        status: nextStatus,
        ...(nextStatus === "SHIPPED" && normalizedTrackingNumber
          ? { trackingNumber: normalizedTrackingNumber }
          : {}),
      });

      setTrackingNumber("");
      setNotice("وضعیت سفارش با موفقیت به‌روزرسانی شد.");
    } catch {
      setNotice("به‌روزرسانی وضعیت سفارش انجام نشد. لطفاً دوباره تلاش کنید.");
    }
  };

  /**
   * Cancels a pending order after administrator confirmation.
   *
   * @returns Promise resolved after the cancellation mutation.
   */
  const cancelOrder = async (): Promise<void> => {
    if (!order || order.status !== "PENDING") {
      return;
    }

    const confirmed = window.confirm("آیا از لغو این سفارش اطمینان دارید؟");

    if (!confirmed) {
      return;
    }

    try {
      await cancelOrderMutation.mutateAsync(orderId);

      setNotice("سفارش با موفقیت لغو شد.");
    } catch {
      setNotice("لغو سفارش انجام نشد. لطفاً دوباره تلاش کنید.");
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-16 animate-pulse rounded-2xl bg-gray-100" />

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
          <div className="space-y-4 xl:col-span-2">
            <div className="h-56 animate-pulse rounded-2xl bg-gray-100" />
            <div className="h-48 animate-pulse rounded-2xl bg-gray-100" />
          </div>

          <div className="space-y-4">
            <div className="h-52 animate-pulse rounded-2xl bg-gray-100" />
            <div className="h-40 animate-pulse rounded-2xl bg-gray-100" />
          </div>
        </div>
      </div>
    );
  }

  if (isError || !order) {
    return (
      <div className="rounded-2xl border border-red-100 bg-red-50 p-6 text-center">
        <p className="text-sm font-medium text-red-700">
          دریافت اطلاعات سفارش با مشکل مواجه شد.
        </p>

        <button
          type="button"
          onClick={() => refetch()}
          disabled={isRefetching}
          className="mt-4 rounded-xl bg-[#123f35] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#1b5548] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isRefetching ? "در حال دریافت..." : "تلاش مجدد"}
        </button>
      </div>
    );
  }

  const isMutating =
    updateStatusMutation.isPending || cancelOrderMutation.isPending;

  return (
    <div className="space-y-6">
      <OrderDetailsHeader
        orderNumber={order.orderNumber}
        status={order.status}
        createdAt={order.createdAt}
      />

      {notice && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-[#dce9d6] bg-[#edf4e9] px-4 py-3 text-sm text-[#123f35]">
          <span>{notice}</span>

          <button
            type="button"
            onClick={() => setNotice("")}
            className="text-xs text-[#78936e]"
          >
            بستن
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="space-y-4 xl:col-span-2">
          <OrderItemsSection items={order.items} />

          <OrderShippingSection
            shippingAddress={order.shippingAddress}
            shipments={order.shipments ?? []}
          />

          <OrderTimelineSection order={order} />
        </div>

        <div className="space-y-4">
          <OrderStatusActions
            currentStatus={order.status}
            trackingNumber={trackingNumber}
            onTrackingNumberChange={setTrackingNumber}
            isUpdating={updateStatusMutation.isPending}
            isCanceling={cancelOrderMutation.isPending}
            onAdvanceStatus={updateStatus}
            onCancelOrder={cancelOrder}
            disabled={isMutating}
            canUpdate={canUpdate}
            canCancelOrder={canCancel}
          />

          <OrderCustomerSection customer={order.user} onCopyText={copyText} />

          <OrderPaymentSection orderId={order.id} order={order} />

          <OrderNote note={order.note} />
        </div>
      </div>

      <div className="text-xs text-gray-400">
        آخرین به‌روزرسانی: {new Date(order.updatedAt).toLocaleString("fa-IR")}
      </div>
    </div>
  );
}
