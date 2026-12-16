"use client";

import Link from "next/link";
import { Plus } from "lucide-react";

import { useAdminPermission } from "@/features/admin/contexts/AdminPermissionsContext";

/**
 * Renders the category management heading and authorized create action.
 */
export default function CategoryHeader() {
  const canCreate = useAdminPermission("categories.create");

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

      {canCreate && (
        <Link
          href="/admin/categories/new"
          className="inline-flex items-center gap-2 rounded-xl bg-[#123f35] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#1b5548]"
        >
          <Plus size={17} />
          دسته‌بندی جدید
        </Link>
      )}
    </div>
  );
}
