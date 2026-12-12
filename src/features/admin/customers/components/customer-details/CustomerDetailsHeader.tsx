import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * Displays the customer details page heading.
 *
 * @param props - Customer identifier.
 * @returns Customer details header.
 */
export default function CustomerDetailsHeader({
  customerId,
}: {
  customerId: number;
}) {
  return (
    <div className="flex items-center gap-3">
      <Link
        href="/admin/customers"
        className="rounded-xl border border-[#eae9e3] p-2 text-gray-500 transition hover:bg-white"
        aria-label="بازگشت به مشتریان"
      >
        <ArrowRight size={19} />
      </Link>

      <div>
        <h1 className="text-xl font-bold text-[#123f35] sm:text-2xl">
          جزئیات مشتری
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          شناسه مشتری: {customerId.toLocaleString("fa-IR")}
        </p>
      </div>
    </div>
  );
}
