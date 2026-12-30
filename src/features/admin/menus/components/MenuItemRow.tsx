import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Eye,
  EyeOff,
  GripVertical,
  Link2,
  Pencil,
  Trash2,
} from "lucide-react";

import type { AdminMenuApiItem } from "../types/menu.types";

/**
 * Defines the actions and display options for a menu item row.
 */
type MenuItemRowProps = {
  item: AdminMenuApiItem;
  nested?: boolean;
  canMoveUp: boolean;
  canMoveDown: boolean;
  onEdit: () => void;
  onDelete: () => void;
  onToggle: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
};

/**
 * Renders one menu item and its available administrative actions.
 */
export default function MenuItemRow({
  item,
  nested = false,
  canMoveUp,
  canMoveDown,
  onEdit,
  onDelete,
  onToggle,
  onMoveUp,
  onMoveDown,
}: MenuItemRowProps) {
  return (
    <div
      className={`flex flex-col gap-3 p-3 sm:flex-row sm:items-center sm:justify-between ${
        nested ? "rounded-xl border border-[#eae9e3] bg-white" : ""
      }`}
    >
      <div className="flex min-w-0 items-center gap-3">
        {nested ? (
          <div className="mr-3 h-5 w-5 shrink-0 rounded-bl-lg border-b-2 border-r-2 border-[#d8ddd3]" />
        ) : (
          <GripVertical size={17} className="shrink-0 text-gray-300" />
        )}

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#edf4e9] text-[#52744d]">
          {item.type === "external" ? (
            <ExternalLink size={18} />
          ) : (
            <Link2 size={18} />
          )}
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold text-gray-800">
              {item.title}
            </span>

            <span
              className={`rounded-full px-2 py-0.5 text-[10px] ${
                item.isActive
                  ? "bg-green-50 text-green-700"
                  : "bg-gray-100 text-gray-500"
              }`}
            >
              {item.isActive ? "فعال" : "غیرفعال"}
            </span>

            {item.type === "external" && (
              <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] text-blue-600">
                خارجی
              </span>
            )}
          </div>

          <p
            dir="ltr"
            className="mt-1 truncate text-right text-xs text-gray-400"
          >
            {item.url}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-end gap-1 border-t border-gray-100 pt-2 sm:border-0 sm:pt-0">
        <button
          type="button"
          onClick={onMoveUp}
          disabled={!canMoveUp}
          title="انتقال به بالا"
          className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 disabled:opacity-25"
        >
          <ChevronUp size={17} />
        </button>

        <button
          type="button"
          onClick={onMoveDown}
          disabled={!canMoveDown}
          title="انتقال به پایین"
          className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 disabled:opacity-25"
        >
          <ChevronDown size={17} />
        </button>

        <button
          type="button"
          onClick={onToggle}
          title={item.isActive ? "غیرفعال کردن" : "فعال کردن"}
          className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-[#52744d]"
        >
          {item.isActive ? <Eye size={17} /> : <EyeOff size={17} />}
        </button>

        <button
          type="button"
          onClick={onEdit}
          title="ویرایش"
          className="rounded-lg p-2 text-gray-400 transition hover:bg-blue-50 hover:text-blue-600"
        >
          <Pencil size={17} />
        </button>

        <button
          type="button"
          onClick={onDelete}
          title="حذف"
          className="rounded-lg p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-600"
        >
          <Trash2 size={17} />
        </button>
      </div>
    </div>
  );
}
