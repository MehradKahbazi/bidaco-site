import { TicketPercent } from "lucide-react";

/**
 * Displays an empty state when no coupons match the current filters.
 *
 * @returns Empty coupon state.
 */
export default function DiscountsEmptyState() {
  return (
    <div className="py-12 text-center text-sm text-gray-400">
      <TicketPercent className="mx-auto mb-3" size={30} />
      تخفیفی با این مشخصات پیدا نشد.
    </div>
  );
}
