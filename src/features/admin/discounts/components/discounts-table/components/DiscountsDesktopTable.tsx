"use client";

import Link from "next/link";
import { CheckCircle2, Copy, Pencil, Trash2, XCircle } from "lucide-react";

import { useAdminPermission } from "@/features/admin/contexts/AdminPermissionsContext";
import type { AdminCoupon } from "../../../types/coupon-api.types";

import DiscountStatusBadge from "./DiscountStatusBadge";
import DiscountsEmptyState from "./DiscountsEmptyState";

import {
  formatCouponDate,
  formatCouponDiscount,
  formatCouponPrice,
  getCouponDisplayStatus,
} from "../utils/discounts-table.utils";

type DiscountsDesktopTableProps = {
  coupons: AdminCoupon[];
  updatingCouponId: number | null;
  onCopy: (code: string) => void;
  onToggleStatus: (coupon: AdminCoupon) => void;
  onDelete: (coupon: AdminCoupon) => void;
};

/**
 * Renders coupons in a desktop table layout.
 *
 * @param props - Coupon records and row action handlers.
 * @returns Desktop coupon table.
 */
export default function DiscountsDesktopTable({
  coupons,
  updatingCouponId,
  onCopy,
  onToggleStatus,
  onDelete,
}: DiscountsDesktopTableProps) {
  const canUpdate = useAdminPermission("discounts.update");
  const canDelete = useAdminPermission("discounts.delete");

  if (coupons.length === 0) {
    return <DiscountsEmptyState />;
  }

  return (
    <div className="hidden overflow-x-auto md:block">
      <table className="w-full min-w-[900px] text-right text-sm">
        <thead>
          <tr className="border-b border-[#eae9e3] text-xs text-gray-500">
            <th className="px-3 py-4 font-medium">کد تخفیف</th>
            <th className="px-3 py-4 font-medium">میزان تخفیف</th>
            <th className="px-3 py-4 font-medium">نوع خرید</th>
            <th className="px-3 py-4 font-medium">حداقل سفارش</th>
            <th className="px-3 py-4 font-medium">استفاده</th>
            <th className="px-3 py-4 font-medium">بازه اعتبار</th>
            <th className="px-3 py-4 font-medium">وضعیت</th>
            <th className="px-3 py-4 font-medium">عملیات</th>
          </tr>
        </thead>

        <tbody>
          {coupons.map((coupon) => {
            const status = getCouponDisplayStatus(coupon);
            const isUpdating = updatingCouponId === coupon.id;

            return (
              <tr
                key={coupon.id}
                className="border-b border-[#f0efe9] last:border-0"
              >
                <td className="px-3 py-4">
                  <p className="font-semibold text-[#123f35]">{coupon.code}</p>
                  <p className="mt-1 text-xs text-gray-400">
                    شناسه: {coupon.id.toLocaleString("fa-IR")}
                  </p>
                </td>

                <td className="px-3 py-4 font-medium text-gray-700">
                  {formatCouponDiscount(coupon)}
                </td>

                <td className="px-3 py-4 text-gray-600">
                  {coupon.applicability === "RETAIL"
                    ? "خرید عادی"
                    : coupon.applicability === "BULK"
                      ? "خرید عمده"
                      : "هر دو نوع"}
                </td>

                <td className="px-3 py-4 text-gray-600">
                  {formatCouponPrice(coupon.minOrderAmount)}
                </td>

                <td className="px-3 py-4 text-gray-600">
                  {coupon.usedCount.toLocaleString("fa-IR")}
                  {coupon.usageLimit !== null
                    ? ` از ${coupon.usageLimit.toLocaleString("fa-IR")}`
                    : " بار"}
                </td>

                <td className="px-3 py-4 text-xs text-gray-500">
                  <div>{formatCouponDate(coupon.startsAt)}</div>
                  <div className="mt-1">
                    {formatCouponDate(coupon.expiresAt)}
                  </div>
                </td>

                <td className="px-3 py-4">
                  <DiscountStatusBadge status={status} />
                </td>

                <td className="px-3 py-4">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onCopy(coupon.code)}
                      title="کپی کد"
                      className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                    >
                      <Copy size={16} />
                    </button>

                    {canUpdate && (
                      <>
                        <Link
                          href={`/admin/discounts/${coupon.id}`}
                          title="ویرایش"
                          className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                        >
                          <Pencil size={16} />
                        </Link>

                        <button
                          type="button"
                          onClick={() => onToggleStatus(coupon)}
                          disabled={isUpdating}
                          title={coupon.active ? "غیرفعال کردن" : "فعال کردن"}
                          className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 disabled:opacity-40"
                        >
                          {coupon.active ? (
                            <XCircle size={16} />
                          ) : (
                            <CheckCircle2 size={16} />
                          )}
                        </button>
                      </>
                    )}

                    {canDelete && (
                      <button
                        type="button"
                        onClick={() => onDelete(coupon)}
                        title="حذف"
                        className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
