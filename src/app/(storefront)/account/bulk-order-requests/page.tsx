import { ClipboardList } from "lucide-react";

import BulkOrderRequestList from "@/features/account/bulk-order-requests/components/BulkOrderRequestList";

/**
 * Renders the authenticated customer's bulk order request history.
 *
 * @returns Customer bulk order history page.
 */
export default function CustomerBulkOrderRequestsPage() {
  return (
    <div className="space-y-5">
      <section className="flex items-center gap-3 rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#edf4e9] text-[#123f35]">
          <ClipboardList size={24} />
        </div>

        <div>
          <h2 className="text-lg font-bold text-[#123f35]">
            درخواست‌های عمده من
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            مشاهده وضعیت درخواست‌ها و پیگیری پرداخت خریدهای عمده
          </p>
        </div>
      </section>

      <BulkOrderRequestList />
    </div>
  );
}
