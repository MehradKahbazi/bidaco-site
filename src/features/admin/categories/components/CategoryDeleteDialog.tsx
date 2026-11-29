"use client";

import { AlertCircle, LoaderCircle } from "lucide-react";

import type { AdminCategoryApi } from "../types/category.types";

interface CategoryDeleteDialogProps {
  category: AdminCategoryApi | null;
  isDeleting: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

/**
 * Displays a confirmation dialog before deleting a category.
 */
export default function CategoryDeleteDialog({
  category,
  isDeleting,
  onClose,
  onConfirm,
}: CategoryDeleteDialogProps) {
  if (!category) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isDeleting) {
          onClose();
        }
      }}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-category-title"
        className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl"
      >
        <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-red-50 text-red-500">
          <AlertCircle size={24} />
        </div>

        <h2 id="delete-category-title" className="font-bold text-gray-800">
          حذف دسته‌بندی
        </h2>

        <p className="mt-2 text-sm leading-7 text-gray-500">
          آیا از حذف دسته‌بندی «{category.name}» مطمئنی؟ این عملیات قابل بازگشت
          نیست.
        </p>

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={isDeleting}
            className="flex-1 rounded-xl border border-[#eae9e3] px-4 py-3 text-sm text-gray-600 disabled:opacity-50"
          >
            انصراف
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={isDeleting}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-500 px-4 py-3 text-sm font-medium text-white transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isDeleting && <LoaderCircle size={16} className="animate-spin" />}
            {isDeleting ? "در حال حذف..." : "حذف دسته‌بندی"}
          </button>
        </div>
      </div>
    </div>
  );
}
