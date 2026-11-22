/**
 * Displays available inventory with low-stock and out-of-stock states.
 *
 * @param props - Available inventory quantity.
 * @returns Inventory label.
 */
export default function ProductStockLabel({ stock }: { stock: number }) {
  if (stock === 0) {
    return <span className="text-xs font-semibold text-red-600">ناموجود</span>;
  }

  if (stock <= 10) {
    return (
      <span className="text-xs font-semibold text-amber-600">
        {stock.toLocaleString("fa-IR")} عدد · کم
      </span>
    );
  }

  return (
    <span className="text-xs text-gray-600">
      {stock.toLocaleString("fa-IR")} عدد
    </span>
  );
}
