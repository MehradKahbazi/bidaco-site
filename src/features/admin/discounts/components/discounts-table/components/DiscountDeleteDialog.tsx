import { X } from "lucide-react";

import type { AdminCoupon } from "../../../types/coupon-api.types";

type DiscountDeleteDialogProps = {
  coupon: AdminCoupon | null;
  isDeleting: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

/**
 * Displays the coupon deletion confirmation dialog.
 *
 * @param props - Selected coupon and dialog action handlers.
 * @returns Deletion dialog or null when closed.
 */
export default function DiscountDeleteDialog({
  coupon,
  isDeleting,
  onClose,
  onConfirm,
}: DiscountDeleteDialogProps) {
  if (!coupon) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-[#123f35]">حذف کد تخفیف</h2>

          <button
            type="button"
            onClick={onClose}
            disabled={isDeleting}
            aria-label="بستن"
          >
            <X size={19} />
          </button>
        </div>

        <p className="mt-4 text-sm leading-7 text-gray-600">
          آیا از حذف کد{" "}
          <strong className="text-[#123f35]">{coupon.code}</strong> مطمئن هستید؟
        </p>

        <div className="mt-6 flex gap-2">
          <button
            type="button"
            onClick={onClose}
            disabled={isDeleting}
            className="flex-1 rounded-xl border border-[#eae9e3] py-3 text-sm disabled:opacity-50"
          >
            انصراف
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={isDeleting}
            className="flex-1 rounded-xl bg-red-600 py-3 text-sm text-white disabled:opacity-50"
          >
            {isDeleting ? "در حال حذف..." : "حذف تخفیف"}
          </button>
        </div>
      </div>
    </div>
  );
}
