"use client";

import Link from "next/link";
import { Plus } from "lucide-react";

import { useAdminPermission } from "@/features/admin/contexts/AdminPermissionsContext";

/**
 * Renders the product listing heading and authorized create action.
 *
 * @returns Product page header.
 */
export default function ProductsPageHeader() {
  const canCreate = useAdminPermission("products.create");

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-xl font-black text-[#123f35] sm:text-2xl">
          محصولات
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          مدیریت محصولات، قیمت‌ها و موجودی فروشگاه
        </p>
      </div>

      {canCreate && (
        <Link
          href="/admin/products/new"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#123f35] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#1c5144]"
        >
          <Plus size={18} />
          افزودن محصول
        </Link>
      )}
    </div>
  );
}
