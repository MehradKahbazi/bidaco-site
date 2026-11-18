"use client";

import { MapPin, Trash2, X } from "lucide-react";

/**
 * Defines the properties required by the address deletion modal.
 */
type DeleteAddressModalProps = {
  /** Controls whether the modal is visible. */
  isOpen: boolean;
  /** Optional title of the address being deleted. */
  addressTitle?: string;
  /** Confirms the deletion request. */
  onConfirm: () => void;
  /** Closes the modal without deleting the address. */
  onClose: () => void;
  /** Indicates whether the deletion request is currently running. */
  isPending?: boolean;
};

/**
 * Displays a confirmation dialog before deleting a saved address.
 *
 * @param props - Modal visibility, address title, and action callbacks.
 * @returns The address deletion confirmation dialog.
 */
export default function DeleteAddressModal({
  isOpen,
  addressTitle,
  onConfirm,
  onClose,
  isPending = false,
}: DeleteAddressModalProps) {
  return (
    <div
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4 backdrop-blur-[2px] transition-opacity duration-300 ${
        isOpen
          ? "visible opacity-100"
          : "invisible pointer-events-none opacity-0"
      }`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isPending) {
          onClose();
        }
      }}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-address-title"
        aria-describedby="delete-address-description"
        className={`w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl transition-all duration-300 ease-out sm:p-6 ${
          isOpen
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-4 scale-95 opacity-0"
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="grid size-12 place-items-center rounded-full bg-red-50 text-red-600">
            <Trash2 size={23} />
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isPending}
            aria-label="بستن"
            className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <X size={20} />
          </button>
        </div>

        <h2
          id="delete-address-title"
          className="mt-5 text-lg font-extrabold text-[#123f35]"
        >
          حذف آدرس
        </h2>

        <p
          id="delete-address-description"
          className="mt-3 text-sm leading-7 text-gray-500"
        >
          آیا از حذف این آدرس اطمینان داری؟
          {addressTitle && (
            <span className="font-bold text-gray-700"> ({addressTitle})</span>
          )}
          <br />
          این عملیات قابل بازگشت نیست.
        </p>

        <div className="mt-7 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={isPending}
            className="h-11 flex-1 rounded-xl border border-[#eae9e3] text-sm font-bold text-[#123f35] transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            انصراف
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={isPending}
            className="h-11 flex-1 rounded-xl bg-red-600 text-sm font-bold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPending ? "در حال حذف..." : "حذف آدرس"}
          </button>
        </div>
      </div>
    </div>
  );
}
