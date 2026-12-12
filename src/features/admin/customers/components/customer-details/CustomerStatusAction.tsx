"use client";

import { useState } from "react";
import { Ban, CheckCircle2, X } from "lucide-react";

import type { AdminCustomerStatus } from "../../types/admin-customer-api.types";

/**
 * Provides a confirmation flow for changing a customer's account status.
 *
 * @param props Current status, mutation state, and confirmation callback.
 * @returns Customer status action.
 */
export default function CustomerStatusAction({
  status,
  isPending,
  onConfirm,
}: {
  status: AdminCustomerStatus;
  isPending: boolean;
  onConfirm: (status: AdminCustomerStatus) => void;
}) {
  const [isConfirming, setIsConfirming] = useState(false);

  const nextStatus: AdminCustomerStatus =
    status === "ACTIVE" ? "BLOCKED" : "ACTIVE";

  const isBlocking = nextStatus === "BLOCKED";

  const handleConfirm = () => {
    onConfirm(nextStatus);
    setIsConfirming(false);
  };

  if (isConfirming) {
    return (
      <div className="mt-5 rounded-xl border border-[#eae9e3] bg-[#fafaf7] p-4">
        <p className="text-sm font-medium text-gray-700">
          {isBlocking
            ? "آیا از مسدود کردن این حساب کاربری اطمینان داری؟"
            : "آیا از فعال‌سازی مجدد این حساب کاربری اطمینان داری؟"}
        </p>

        <p className="mt-1 text-xs leading-6 text-gray-500">
          {isBlocking
            ? "مشتری پس از مسدود شدن، دیگر به بخش‌های نیازمند احراز هویت دسترسی نخواهد داشت."
            : "مشتری پس از فعال‌سازی مجدد می‌تواند دوباره از حساب کاربری خود استفاده کند."}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleConfirm}
            disabled={isPending}
            className={`rounded-lg px-4 py-2 text-xs font-medium text-white transition disabled:cursor-not-allowed disabled:opacity-50 ${
              isBlocking
                ? "bg-red-600 hover:bg-red-700"
                : "bg-[#123f35] hover:bg-[#0d3029]"
            }`}
          >
            {isPending
              ? "در حال ثبت..."
              : isBlocking
                ? "بله، مسدود شود"
                : "بله، فعال شود"}
          </button>

          <button
            type="button"
            onClick={() => setIsConfirming(false)}
            disabled={isPending}
            className="flex items-center gap-1 rounded-lg border border-[#eae9e3] bg-white px-4 py-2 text-xs text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
          >
            <X size={14} />
            انصراف
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-5 border-t border-[#f0efe9] pt-5">
      <button
        type="button"
        onClick={() => setIsConfirming(true)}
        disabled={isPending}
        className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50 ${
          isBlocking
            ? "border border-red-100 bg-red-50 text-red-700 hover:bg-red-100"
            : "border border-green-100 bg-green-50 text-green-700 hover:bg-green-100"
        }`}
      >
        {isBlocking ? <Ban size={17} /> : <CheckCircle2 size={17} />}

        {isBlocking ? "مسدود کردن حساب مشتری" : "فعال‌سازی حساب مشتری"}
      </button>
    </div>
  );
}
