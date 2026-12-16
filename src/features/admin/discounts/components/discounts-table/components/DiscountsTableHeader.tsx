"use client";

import Link from "next/link";
import { Plus } from "lucide-react";

import { useAdminPermission } from "@/features/admin/contexts/AdminPermissionsContext";

/**
 * Renders the coupon management heading and authorized create action.
 *
 * @returns Coupon table header.
 */
export default function DiscountsTableHeader() {
  const canCreate = useAdminPermission("discounts.create");

  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <h1 className="text-xl font-bold text-[#123f35] sm:text-2xl">
          کدهای تخفیف
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          مدیریت تخفیف‌ها و پیشنهادهای ویژه فروشگاه
        </p>
      </div>

      {canCreate && (
        <Link
          href="/admin/discounts/new"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123f35] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#0d3028]"
        >
          <Plus size={18} />
          ایجاد کد تخفیف
        </Link>
      )}
    </div>
  );
}
