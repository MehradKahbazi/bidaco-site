import Link from "next/link";
import { Plus } from "lucide-react";

/**
 * Renders the category management page heading and create button.
 */
export default function CategoryHeader() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-xl font-bold text-[#123f35] sm:text-2xl">
          دسته‌بندی محصولات
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          مدیریت دسته‌بندی‌ها و ساختار محصولات فروشگاه
        </p>
      </div>

      <Link
        href="/admin/categories/new"
        className="inline-flex items-center gap-2 rounded-xl bg-[#123f35] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#1b5548]"
      >
        <Plus size={17} />
        دسته‌بندی جدید
      </Link>
    </div>
  );
}
