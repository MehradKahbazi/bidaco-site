"use client";

import { useState } from "react";
import Link from "next/link";
import { LoaderCircle, Pencil, Trash2 } from "lucide-react";

import type { MockAdminAttribute } from "../../types/attribute.mock.types";

/**
 * Props accepted by the attribute action controls.
 */
type AttributeActionsProps = {
  /** Attribute associated with these actions. */
  attribute: MockAdminAttribute;
  /** Toggles the attribute active state. */
  onToggle: () => void | Promise<void>;
  /** Requests deletion of the attribute. */
  onDelete: () => void;
};

/**
 * Renders edit, status toggle, and delete controls for an attribute.
 *
 * @param props - Attribute data and action callbacks.
 * @returns The attribute action controls.
 */
export default function AttributeActions({
  attribute,
  onToggle,
  onDelete,
}: AttributeActionsProps) {
  const [isToggling, setIsToggling] = useState(false);

  /**
   * Executes the status update and prevents duplicate requests.
   *
   * @returns Promise resolved after the status update finishes.
   */
  const handleToggle = async (): Promise<void> => {
    if (isToggling) return;

    setIsToggling(true);

    try {
      await onToggle();
    } finally {
      setIsToggling(false);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <Link
        href={`/admin/attributes/${attribute.id}`}
        aria-label="ویرایش ویژگی"
        className="flex size-9 items-center justify-center rounded-lg text-gray-400 transition hover:bg-[#edf4e9] hover:text-[#315b3d]"
      >
        <Pencil size={16} />
      </Link>

      <button
        type="button"
        onClick={() => void handleToggle()}
        disabled={isToggling}
        aria-label={
          attribute.status === "active"
            ? "غیرفعال کردن ویژگی"
            : "فعال کردن ویژگی"
        }
        className="inline-flex min-w-[76px] items-center justify-center gap-1 rounded-lg px-2 py-2 text-xs text-gray-500 transition hover:bg-[#f6f6f1] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isToggling ? (
          <LoaderCircle size={14} className="animate-spin" />
        ) : attribute.status === "active" ? (
          "غیرفعال"
        ) : (
          "فعال"
        )}
      </button>

      <button
        type="button"
        onClick={onDelete}
        aria-label="حذف ویژگی"
        className="flex size-9 items-center justify-center rounded-lg text-gray-400 transition hover:bg-red-50 hover:text-red-500"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
}
