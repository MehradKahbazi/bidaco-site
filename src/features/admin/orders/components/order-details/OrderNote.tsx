import { AlertCircle } from "lucide-react";

import type { AdminOrderApi } from "../../types/admin-order-api.types";

/**
 * Defines the properties of the order note component.
 */
type OrderNoteProps = {
  note: AdminOrderApi["note"];
};

/**
 * Displays an optional customer note attached to an order.
 *
 * @param props - Optional order note.
 * @returns Order note panel or null when no note exists.
 */
export default function OrderNote({ note }: OrderNoteProps) {
  if (!note?.trim()) {
    return null;
  }

  return (
    <div className="rounded-2xl border border-amber-100 bg-amber-50 p-4">
      <div className="flex items-center gap-2 text-amber-700">
        <AlertCircle size={17} />

        <p className="text-sm font-semibold">یادداشت سفارش</p>
      </div>

      <p className="mt-2 text-sm leading-6 text-amber-800">{note}</p>
    </div>
  );
}
