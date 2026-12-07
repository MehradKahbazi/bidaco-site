"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

import OrderDetails from "@/features/account/components/OrderDetails";
import {
  useCustomerOrder,
  useRetryCustomerOrderPayment,
} from "@/features/account/hooks/orders.queries";

/**
 * Displays the authenticated customer's live order details.
 *
 * @returns Order details, loading state, or an appropriate error state.
 */
export default function OrderDetailsPage() {
  const params = useParams<{ id: string }>();
  const orderId = Number(params.id);

  const orderQuery = useCustomerOrder(orderId);
  const paymentRetry = useRetryCustomerOrderPayment(orderId);

  if (!Number.isSafeInteger(orderId) || orderId <= 0) {
    return (
      <section
        dir="rtl"
        className="rounded-2xl border border-[#eae9e3] bg-white px-5 py-12 text-center"
      >
        <h2 className="text-lg font-bold text-[#123f35]">
          شناسه سفارش معتبر نیست
        </h2>

        <Link
          href="/account/orders"
          className="mt-5 inline-flex rounded-xl bg-[#123f35] px-4 py-3 text-sm font-medium text-white"
        >
          بازگشت به سفارش‌ها
        </Link>
      </section>
    );
  }

  if (orderQuery.isLoading) {
    return (
      <div
        dir="rtl"
        className="animate-pulse space-y-5"
        aria-label="در حال دریافت جزئیات سفارش"
      >
        <div className="h-8 w-36 rounded-lg bg-[#edf4e9]" />
        <div className="h-48 rounded-2xl bg-[#edf4e9]" />
        <div className="h-64 rounded-2xl bg-[#edf4e9]" />
        <div className="h-56 rounded-2xl bg-[#edf4e9]" />
      </div>
    );
  }

  if (orderQuery.isError || !orderQuery.data) {
    return (
      <section
        dir="rtl"
        className="rounded-2xl border border-[#eae9e3] bg-white px-5 py-12 text-center"
      >
        <h2 className="text-lg font-bold text-[#123f35]">
          دریافت جزئیات سفارش ممکن نیست
        </h2>

        <p className="mt-2 text-sm leading-7 text-gray-500">
          ممکن است سفارش وجود نداشته باشد یا به حساب کاربری شما تعلق نداشته
          باشد.
        </p>

        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => void orderQuery.refetch()}
            className="rounded-xl bg-[#123f35] px-4 py-3 text-sm font-medium text-white"
          >
            تلاش مجدد
          </button>

          <Link
            href="/account/orders"
            className="rounded-xl border border-[#eae9e3] px-4 py-3 text-sm font-medium text-gray-700"
          >
            بازگشت به سفارش‌ها
          </Link>
        </div>
      </section>
    );
  }

  return (
    <div dir="rtl" className="space-y-4">
      {paymentRetry.isError && (
        <p
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700"
        >
          {paymentRetry.error instanceof Error
            ? paymentRetry.error.message
            : "پرداخت مجدد با خطا مواجه شد."}
        </p>
      )}

      {paymentRetry.isSuccess && (
        <p
          role="status"
          className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm leading-6 text-emerald-700"
        >
          درخواست پرداخت با موفقیت پردازش شد.
        </p>
      )}

      <OrderDetails
        order={orderQuery.data}
        isRetryingPayment={paymentRetry.isPending}
        onRetryPayment={() => paymentRetry.mutate()}
      />
    </div>
  );
}
