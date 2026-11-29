import { AlertCircle } from "lucide-react";

import type { MockAdminAttribute } from "../../types/attribute.mock.types";

/**
 * Props accepted by the attribute deletion dialog.
 */
type AttributeDeleteDialogProps = {
  /** Attribute awaiting deletion confirmation. */
  attribute: MockAdminAttribute;
  /** Cancels the deletion operation. */
  onCancel: () => void;
  /** Confirms the deletion operation. */
  onConfirm: () => void;
};

/**
 * Renders a confirmation dialog before deleting an attribute.
 *
 * @param props - Selected attribute and confirmation callbacks.
 * @returns The attribute deletion dialog.
 */
export default function AttributeDeleteDialog({
  attribute,
  onCancel,
  onConfirm,
}: AttributeDeleteDialogProps) {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onCancel();
        }
      }}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-attribute-title"
        className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl"
      >
        <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-red-50 text-red-500">
          <AlertCircle size={24} />
        </div>

        <h2 id="delete-attribute-title" className="font-bold text-gray-800">
          حذف ویژگی
        </h2>

        <p className="mt-2 text-sm leading-7 text-gray-500">
          آیا از حذف ویژگی «{attribute.name}» مطمئنی؟ این عملیات فقط زمانی انجام
          می‌شود که ویژگی مقدار انتخابی یا وابستگی ثبت‌شده به محصولات نداشته
          باشد.
        </p>

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 rounded-xl border border-[#eae9e3] px-4 py-3 text-sm text-gray-600"
          >
            انصراف
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 rounded-xl bg-red-500 px-4 py-3 text-sm font-medium text-white hover:bg-red-600"
          >
            حذف ویژگی
          </button>
        </div>
      </div>
    </div>
  );
}
