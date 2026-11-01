"use client";

import { useState } from "react";
import { ShoppingBag, Search, PackageOpen } from "lucide-react";

import { mockOrders } from "@/features/account/data/account.mock";
import OrderCard from "@/features/account/components/OrderCard";
import EmptyState from "@/features/shared/components/EmptyState";
import type { OrderStatus } from "@/features/account/types/account.types";

const filters: { label: string; value: OrderStatus | "all" }[] = [
  { label: "همه سفارش‌ها", value: "all" },
  { label: "در انتظار پرداخت", value: "pending" },
  { label: "در حال آماده‌سازی", value: "processing" },
  { label: "ارسال شده", value: "shipped" },
  { label: "تحویل شده", value: "delivered" },
  { label: "لغو شده", value: "cancelled" },
];

export default function OrdersPage() {
  const [activeFilter, setActiveFilter] = useState<OrderStatus | "all">("all");

  const filteredOrders = mockOrders.filter(
    (order) => activeFilter === "all" || order.status === activeFilter,
  );

  const hasOrders = mockOrders.length > 0;

  return (
    <div className="space-y-5">
      <section className="flex items-center gap-3 rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#edf4e9] text-[#123f35]">
          <ShoppingBag size={24} />
        </div>

        <div>
          <h2 className="text-lg font-bold text-[#123f35]">سفارش‌های من</h2>
          <p className="mt-1 text-sm text-gray-500">
            مشاهده و پیگیری سفارش‌های ثبت‌شده
          </p>
        </div>
      </section>

      {hasOrders ? (
        <>
          <section className="rounded-2xl border border-[#eae9e3] bg-white p-3 sm:p-4">
            <div
              className="flex gap-2 overflow-x-auto pb-1"
              aria-label="فیلتر سفارش‌ها"
            >
              {filters.map((filter) => {
                const isActive = activeFilter === filter.value;

                return (
                  <button
                    key={filter.value}
                    type="button"
                    onClick={() => setActiveFilter(filter.value)}
                    aria-pressed={isActive}
                    className={`shrink-0 rounded-xl px-4 py-2.5 text-sm transition ${
                      isActive
                        ? "bg-[#123f35] font-semibold text-white"
                        : "bg-[#f7f7f2] text-gray-600 hover:bg-[#edf4e9] hover:text-[#123f35]"
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </section>

          <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-gray-600">
              {new Intl.NumberFormat("fa-IR").format(filteredOrders.length)}{" "}
              سفارش
            </p>

            <span className="text-xs text-gray-400">
              جدیدترین سفارش‌ها در ابتدا
            </span>
          </div>

          {filteredOrders.length > 0 ? (
            <div className="space-y-4">
              {filteredOrders.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))}
            </div>
          ) : (
            <section className="flex flex-col items-center rounded-2xl border border-dashed border-[#d8d8cf] bg-white px-5 py-12 text-center">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-[#edf4e9] text-[#123f35]">
                <Search size={25} />
              </div>

              <h3 className="mt-4 font-semibold text-gray-800">
                سفارشی در این دسته وجود ندارد
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                فیلتر دیگری را انتخاب کنید.
              </p>

              <button
                type="button"
                onClick={() => setActiveFilter("all")}
                className="mt-4 rounded-xl bg-[#123f35] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#1b5144]"
              >
                نمایش همه سفارش‌ها
              </button>
            </section>
          )}
        </>
      ) : (
        <EmptyState
          icon={PackageOpen}
          title="هنوز سفارشی ثبت نکردی"
          description="بعد از ثبت اولین سفارش، می‌تونی وضعیت و جزئیات سفارش‌هات رو از این قسمت دنبال کنی."
          actionLabel="مشاهده محصولات"
          actionHref="/products"
        />
      )}
    </div>
  );
}
