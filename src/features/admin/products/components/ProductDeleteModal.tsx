"use client";

import { RefreshCw, Trash2 } from "lucide-react";
import type { AdminProduct } from "../types/product.types";

export type ProductDeleteModalProps = {
  product: AdminProduct | null;
  isDeleting: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

/**
 * Displays a confirmation dialog before deleting a product.
 *
 * @param props - Selected product and deletion callbacks.
 * @returns Confirmation dialog or null when no product is selected.
 */
export default function ProductDeleteModal({
  product,
  isDeleting,
  onClose,
  onConfirm,
}: ProductDeleteModalProps) {
  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4 backdrop-blur-[2px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isDeleting) {
          onClose();
        }
      }}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-product-title"
        className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-2xl sm:p-6"
      >
        <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
          <Trash2 size={23} />
        </div>

        <h2
          id="delete-product-title"
          className="text-lg font-bold text-[#123f35]"
        >
          حذف محصول
        </h2>

        <p className="mt-3 text-sm leading-7 text-gray-500">
          آیا از حذف محصول «{product.name}» مطمئن هستید؟ این عملیات محصول را از
          فهرست فعال حذف می‌کند، اما اطلاعات تاریخی آن در پایگاه داده حفظ
          می‌شود.
        </p>

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={isDeleting}
            className="min-h-11 flex-1 rounded-xl border border-[#eae9e3] text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            انصراف
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={isDeleting}
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-red-600 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isDeleting && <RefreshCw size={15} className="animate-spin" />}
            {isDeleting ? "در حال حذف..." : "حذف محصول"}
          </button>
        </div>
      </div>
    </div>
  );
}
