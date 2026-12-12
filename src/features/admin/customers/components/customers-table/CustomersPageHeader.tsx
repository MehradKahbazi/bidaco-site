import { Users } from "lucide-react";

interface CustomersPageHeaderProps {
  total: number;
}

/**
 * Displays the customer management page heading and total count.
 *
 * @param props - Header properties.
 * @returns Customer page header.
 */
export default function CustomersPageHeader({
  total,
}: CustomersPageHeaderProps) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-xl font-bold text-[#123f35] sm:text-2xl">
          مدیریت مشتریان
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          مشاهده و جست‌وجوی مشتریان ثبت‌نام‌شده در فروشگاه
        </p>
      </div>

      <div className="flex items-center gap-2 rounded-xl border border-[#eae9e3] bg-white px-4 py-3">
        <Users size={18} className="text-[#78936e]" />
        <span className="text-xs text-gray-500">کل مشتریان:</span>
        <strong className="text-sm text-[#123f35]">
          {total.toLocaleString("fa-IR")}
        </strong>
      </div>
    </div>
  );
}
