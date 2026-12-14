import type { InventoryMovementType } from "../../types/inventory.types";

export const INVENTORY_PAGE_SIZE = 20;

export const INVENTORY_INPUT_CLASS =
  "w-full rounded-xl border border-[#eae9e3] bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#78936e] focus:ring-2 focus:ring-[#edf4e9]";

export const INVENTORY_MOVEMENT_LABELS: Record<InventoryMovementType, string> =
  {
    PURCHASE: "خرید",
    SALE: "فروش",
    RETURN: "مرجوعی",
    RECEIPT: "ورود دستی",
    ISSUE: "خروج دستی",
    ADJUSTMENT: "اصلاح موجودی",
    RESERVE: "رزرو",
    RELEASE: "آزادسازی رزرو",
  };
