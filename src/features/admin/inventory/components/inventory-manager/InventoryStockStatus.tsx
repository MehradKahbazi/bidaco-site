import type { InventoryStock } from "../../types/inventory.types";

/**
 * Displays the availability state of a stock record.
 */
export default function InventoryStockStatus({
  stock,
}: {
  stock: InventoryStock;
}) {
  const isEmpty = stock.quantity === 0;
  const isUnavailable = stock.availableQuantity === 0 && !isEmpty;

  const label = isEmpty
    ? "ناموجود"
    : isUnavailable
      ? "تماماً رزروشده"
      : "قابل عرضه";

  const className = isEmpty
    ? "bg-red-50 text-red-600"
    : isUnavailable
      ? "bg-amber-50 text-amber-700"
      : "bg-[#edf4e9] text-[#315b3d]";

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs ${className}`}
    >
      {label}
    </span>
  );
}
