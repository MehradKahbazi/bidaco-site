"use client";

import Link from "next/link";
import { Copy, Pencil, Trash2 } from "lucide-react";

import { useAdminPermission } from "@/features/admin/contexts/AdminPermissionsContext";
import type { AdminCoupon } from "../../../types/coupon-api.types";

import DiscountInfoItem from "./DiscountInfoItem";
import DiscountStatusBadge from "./DiscountStatusBadge";
import DiscountsEmptyState from "./DiscountsEmptyState";

import {
  formatCouponDate,
  formatCouponDiscount,
  formatCouponPrice,
  getCouponDisplayStatus,
} from "../utils/discounts-table.utils";

type DiscountsMobileListProps = {
  coupons: AdminCoupon[];
  onCopy: (code: string) => void;
  onDelete: (coupon: AdminCoupon) => void;
};

/**
 * Renders coupons as cards on small screens.
 *
 * @param props - Coupon records and row action handlers.
 * @returns Mobile coupon list.
 */
export default function DiscountsMobileList({
  coupons,
  onCopy,
  onDelete,
}: DiscountsMobileListProps) {
  const canUpdate = useAdminPermission("discounts.update");
  const canDelete = useAdminPermission("discounts.delete");

  if (coupons.length === 0) {
    return <DiscountsEmptyState />;
  }

  return (
    <div className="space-y-3 md:hidden">
      {coupons.map((coupon) => (
        <div key={coupon.id} className="rounded-xl border border-[#eae9e3] p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="font-bold text-[#123f35]">{coupon.code}</p>
              <p className="mt-1 text-xs text-gray-500">
                شناسه: {coupon.id.toLocaleString("fa-IR")}
              </p>
            </div>

            <DiscountStatusBadge status={getCouponDisplayStatus(coupon)} />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
            <DiscountInfoItem
              label="میزان تخفیف"
              value={formatCouponDiscount(coupon)}
            />

            <DiscountInfoItem
              label="نوع خرید مجاز"
              value={
                coupon.applicability === "RETAIL"
                  ? "خرید عادی"
                  : coupon.applicability === "BULK"
                    ? "خرید عمده"
                    : "هر دو نوع"
              }
            />

            <DiscountInfoItem
              label="حداقل سفارش"
              value={formatCouponPrice(coupon.minOrderAmount)}
            />

            <DiscountInfoItem
              label="تعداد استفاده"
              value={`${coupon.usedCount.toLocaleString("fa-IR")}${
                coupon.usageLimit !== null
                  ? ` / ${coupon.usageLimit.toLocaleString("fa-IR")}`
                  : ""
              }`}
            />

            <DiscountInfoItem
              label="پایان اعتبار"
              value={formatCouponDate(coupon.expiresAt)}
            />
          </div>

          {(canUpdate || canDelete) && (
            <div className="mt-4 flex items-center justify-end gap-2 border-t border-[#f0efe9] pt-3">
              {canUpdate && (
                <Link
                  href={`/admin/discounts/${coupon.id}`}
                  className="rounded-lg bg-[#edf4e9] p-2 text-[#123f35]"
                  aria-label="ویرایش تخفیف"
                >
                  <Pencil size={16} />
                </Link>
              )}

              {canDelete && (
                <button
                  type="button"
                  onClick={() => onDelete(coupon)}
                  className="rounded-lg bg-red-50 p-2 text-red-600"
                  aria-label="حذف تخفیف"
                >
                  <Trash2 size={16} />
                </button>
              )}
            </div>
          )}

          <div className="mt-3 border-t border-[#f0efe9] pt-3">
            <button
              type="button"
              onClick={() => onCopy(coupon.code)}
              className="flex items-center gap-1 text-xs text-gray-500"
            >
              <Copy size={14} />
              کپی کد
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
