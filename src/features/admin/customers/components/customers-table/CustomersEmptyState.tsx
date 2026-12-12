import { Users } from "lucide-react";

/**
 * Displays the empty customer listing state.
 *
 * @returns Empty state message.
 */
export default function CustomersEmptyState() {
  return (
    <div className="py-12 text-center text-sm text-gray-400">
      <Users className="mx-auto mb-3" size={30} />
      مشتری‌ای با این مشخصات پیدا نشد.
    </div>
  );
}
