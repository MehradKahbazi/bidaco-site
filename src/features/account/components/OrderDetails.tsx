import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  MapPin,
  Package,
  Truck,
  CreditCard,
} from "lucide-react";

import type { OrderDetailsData } from "../data/order-details.mock";
import OrderStatusBadge from "./OrderStatusBadge";

type OrderDetailsProps = {
  order: OrderDetailsData;
};

const paymentLabels = {
  paid: "پرداخت شده",
  unpaid: "پرداخت نشده",
  refunded: "مسترد شده",
};

const steps = [
  { label: "ثبت سفارش", icon: CheckCircle2 },
  { label: "آماده‌سازی", icon: Package },
  { label: "تحویل به پست", icon: Truck },
  { label: "تحویل سفارش", icon: CheckCircle2 },
];

export default function OrderDetails({ order }: OrderDetailsProps) {
  const subtotal = order.products.reduce(
    (sum, product) => sum + product.quantity * product.unitPrice,
    0,
  );

  const total = subtotal + order.shippingCost - order.discount;

  const money = (amount: number) =>
    `${new Intl.NumberFormat("fa-IR").format(amount)} تومان`;

  const currentStep =
    order.status === "pending"
      ? 0
      : order.status === "processing"
        ? 1
        : order.status === "shipped"
          ? 2
          : order.status === "delivered"
            ? 3
            : -1;

  return (
    <div className="space-y-5">
      <Link
        href="/account/orders"
        className="inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-[#123f35]"
      >
        <ArrowRight size={17} />
        بازگشت به سفارش‌ها
      </Link>

      <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-[#123f35]">
              سفارش {order.orderNumber}
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              تاریخ ثبت: {order.createdAt}
            </p>
          </div>

          <OrderStatusBadge status={order.status} />
        </div>

        {order.status === "cancelled" ? (
          <p className="mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-700">
            این سفارش لغو شده است.
          </p>
        ) : (
          <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {steps.map(({ label, icon: Icon }, index) => {
              const completed = currentStep >= index;

              return (
                <div key={label} className="relative text-center">
                  <div
                    className={`mx-auto flex size-11 items-center justify-center rounded-full ${
                      completed
                        ? "bg-[#edf4e9] text-[#123f35]"
                        : "bg-gray-100 text-gray-400"
                    }`}
                  >
                    <Icon size={21} />
                  </div>

                  <p
                    className={`mt-2 text-xs ${
                      completed
                        ? "font-semibold text-[#123f35]"
                        : "text-gray-400"
                    }`}
                  >
                    {label}
                  </p>

                  {index < steps.length - 1 && (
                    <div
                      className={`absolute top-5 right-[calc(50%+28px)] hidden h-px w-[calc(100%-56px)] sm:block ${
                        currentStep > index ? "bg-[#123f35]" : "bg-gray-200"
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        )}

        {order.status === "shipped" && order.trackingCode && (
          <p className="mt-5 rounded-xl bg-[#f7f7f2] p-3 text-sm text-gray-700">
            کد رهگیری مرسوله:{" "}
            <span dir="ltr" className="font-semibold">
              {order.trackingCode}
            </span>
          </p>
        )}
      </section>

      <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
        <div className="mb-5 flex items-center gap-2">
          <Package size={21} className="text-[#123f35]" />
          <h3 className="font-bold text-gray-800">محصولات سفارش</h3>
        </div>

        <div className="divide-y divide-[#eae9e3]">
          {order.products.map((product) => (
            <div
              key={product.id}
              className="flex flex-col gap-3 py-4 first:pt-0 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-3">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#f3f5ed] text-[#123f35]">
                  <Package size={22} />
                </div>

                <div>
                  <p className="font-semibold text-gray-800">{product.name}</p>
                  <p className="mt-1 text-sm text-gray-500">
                    {product.description}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    تعداد:{" "}
                    {new Intl.NumberFormat("fa-IR").format(product.quantity)}
                  </p>
                </div>
              </div>

              <p className="text-sm font-semibold text-[#123f35] sm:text-left">
                {money(product.quantity * product.unitPrice)}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-2">
            <MapPin size={21} className="text-[#123f35]" />
            <h3 className="font-bold text-gray-800">آدرس گیرنده</h3>
          </div>

          <p className="font-medium text-gray-800">{order.recipient.name}</p>
          <p dir="ltr" className="mt-2 text-right text-sm text-gray-600">
            {order.recipient.mobile}
          </p>
          <p className="mt-3 text-sm leading-7 text-gray-600">
            {order.recipient.province}، {order.recipient.city}،{" "}
            {order.recipient.address}
          </p>
          <p className="mt-2 text-sm text-gray-500">
            کد پستی: {order.recipient.postalCode}
          </p>
        </div>

        <div className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-2">
            <CreditCard size={21} className="text-[#123f35]" />
            <h3 className="font-bold text-gray-800">خلاصه پرداخت</h3>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between gap-3 text-gray-600">
              <span>جمع محصولات</span>
              <span>{money(subtotal)}</span>
            </div>

            <div className="flex justify-between gap-3 text-gray-600">
              <span>هزینه ارسال</span>
              <span>{money(order.shippingCost)}</span>
            </div>

            <div className="flex justify-between gap-3 text-emerald-700">
              <span>تخفیف</span>
              <span>{money(order.discount)}</span>
            </div>

            <div className="border-t border-[#eae9e3] pt-3">
              <div className="flex justify-between gap-3 font-bold text-[#123f35]">
                <span>مبلغ نهایی</span>
                <span>{money(total)}</span>
              </div>
            </div>
          </div>

          <div className="mt-5 space-y-3 rounded-xl bg-[#f7f7f2] p-3 text-sm">
            <div className="flex items-center justify-between gap-3">
              <span className="text-gray-500">روش پرداخت</span>
              <span className="font-medium text-gray-800">
                {order.paymentMethod}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="text-gray-500">وضعیت پرداخت</span>
              <span
                className={`font-medium ${
                  order.paymentStatus === "paid"
                    ? "text-emerald-700"
                    : order.paymentStatus === "refunded"
                      ? "text-blue-700"
                      : "text-amber-700"
                }`}
              >
                {paymentLabels[order.paymentStatus]}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="text-gray-500">روش ارسال</span>
              <span className="font-medium text-gray-800">
                {order.shippingMethod}
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
