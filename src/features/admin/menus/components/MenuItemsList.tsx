import { Menu, Plus } from "lucide-react";

import MenuItemRow from "./MenuItemRow";

import type { AdminMenuApiItem } from "../types/menu.types";

/**
 * Defines the data and actions required by the menu item list.
 */
type MenuItemsListProps = {
  items: AdminMenuApiItem[];
  search: string;
  getChildren: (parentId: number) => AdminMenuApiItem[];
  onCreate: (parentId?: string) => void;
  onEdit: (item: AdminMenuApiItem) => void;
  onDelete: (id: number) => void;
  onToggle: (item: AdminMenuApiItem) => void;
  onMove: (id: number, direction: -1 | 1) => void;
  canMove: (item: AdminMenuApiItem, direction: -1 | 1) => boolean;
};

/**
 * Renders root menu items and their direct submenu entries.
 */
export default function MenuItemsList({
  items,
  search,
  getChildren,
  onCreate,
  onEdit,
  onDelete,
  onToggle,
  onMove,
  canMove,
}: MenuItemsListProps) {
  if (items.length === 0) {
    return (
      <div className="py-16 text-center">
        <Menu size={36} className="mx-auto text-gray-300" />
        <p className="mt-3 text-sm text-gray-500">
          {search.trim()
            ? "آیتمی مطابق جستجوی شما پیدا نشد."
            : "آیتمی برای نمایش وجود ندارد."}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const children = getChildren(item.id);

        return (
          <div
            key={item.id}
            className="overflow-hidden rounded-xl border border-[#eae9e3]"
          >
            <MenuItemRow
              item={item}
              onEdit={() => onEdit(item)}
              onDelete={() => onDelete(item.id)}
              onToggle={() => onToggle(item)}
              onMoveUp={() => onMove(item.id, -1)}
              onMoveDown={() => onMove(item.id, 1)}
              canMoveUp={canMove(item, -1)}
              canMoveDown={canMove(item, 1)}
            />

            {children.length > 0 && (
              <div className="space-y-2 border-t border-[#eae9e3] bg-[#fafaf7] p-3">
                {children.map((child) => (
                  <MenuItemRow
                    key={child.id}
                    item={child}
                    nested
                    onEdit={() => onEdit(child)}
                    onDelete={() => onDelete(child.id)}
                    onToggle={() => onToggle(child)}
                    onMoveUp={() => onMove(child.id, -1)}
                    onMoveDown={() => onMove(child.id, 1)}
                    canMoveUp={canMove(child, -1)}
                    canMoveDown={canMove(child, 1)}
                  />
                ))}

                <button
                  type="button"
                  onClick={() => onCreate(item.id.toString())}
                  className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-[#52744d] transition hover:text-[#123f35]"
                >
                  <Plus size={15} />
                  افزودن زیرمنو
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
