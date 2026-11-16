"use client";

import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  Search,
  Plus,
  Folder,
  FileText,
  Pencil,
  Trash2,
  X,
} from "lucide-react";
import type { AdminBlogCategory } from "../types/blog-category.types";
import { mockBlogCategories } from "../data/blog-categories.mock";

export default function BlogCategoriesTable() {
  const [categories, setCategories] =
    useState<AdminBlogCategory[]>(mockBlogCategories);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [deleteTarget, setDeleteTarget] = useState<AdminBlogCategory | null>(
    null,
  );

  const filteredCategories = useMemo(() => {
    return categories.filter((category) => {
      const query = search.trim().toLowerCase();

      const matchesSearch =
        !query ||
        category.title.toLowerCase().includes(query) ||
        category.slug.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "all" || category.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [categories, search, statusFilter]);

  const activeCount = categories.filter(
    (category) => category.status === "active",
  ).length;

  const totalPosts = categories.reduce(
    (total, category) => total + category.postCount,
    0,
  );

  const toggleStatus = (id: string) => {
    setCategories((current) =>
      current.map((category) =>
        category.id === id
          ? {
              ...category,
              status: category.status === "active" ? "inactive" : "active",
            }
          : category,
      ),
    );
  };

  const deleteCategory = () => {
    if (!deleteTarget) return;

    setCategories((current) =>
      current.filter((category) => category.id !== deleteTarget.id),
    );

    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6" dir="rtl">
      {/* Page heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-[#123f35] sm:text-2xl">
            دسته‌بندی‌های بلاگ
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            دسته‌بندی مطالب و مقالات وبلاگ را مدیریت کنید.
          </p>
        </div>

        <Link
          href="/admin/blog-categories/new"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123f35] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#1b5547]"
        >
          <Plus size={18} />
          دسته‌بندی جدید
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <StatCard
          icon={<Folder size={20} />}
          label="کل دسته‌بندی‌ها"
          value={categories.length}
        />
        <StatCard
          icon={<Folder size={20} />}
          label="دسته‌بندی‌های فعال"
          value={activeCount}
        />
        <StatCard
          icon={<FileText size={20} />}
          label="مقالات دسته‌بندی‌شده"
          value={totalPosts}
        />
      </div>

      {/* Filters */}
      <div className="rounded-2xl border border-[#eae9e3] bg-white p-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="جست‌وجوی نام یا نامک دسته‌بندی..."
              className="w-full rounded-xl border border-[#eae9e3] py-3 pr-10 pl-4 text-sm outline-none transition focus:border-[#78936e]"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="rounded-xl border border-[#eae9e3] bg-white px-4 py-3 text-sm outline-none focus:border-[#78936e]"
          >
            <option value="all">همه وضعیت‌ها</option>
            <option value="active">فعال</option>
            <option value="inactive">غیرفعال</option>
          </select>
        </div>
      </div>

      {/* Desktop table */}
      <div className="hidden overflow-hidden rounded-2xl border border-[#eae9e3] bg-white md:block">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-right">
            <thead className="bg-[#f8f8f5] text-xs text-gray-500">
              <tr>
                <th className="px-5 py-4 font-medium">دسته‌بندی</th>
                <th className="px-5 py-4 font-medium">نامک</th>
                <th className="px-5 py-4 font-medium">تعداد مقالات</th>
                <th className="px-5 py-4 font-medium">تاریخ ایجاد</th>
                <th className="px-5 py-4 font-medium">وضعیت</th>
                <th className="px-5 py-4 font-medium">عملیات</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#f0efe9]">
              {filteredCategories.map((category) => (
                <tr key={category.id} className="transition hover:bg-[#fcfcfa]">
                  <td className="px-5 py-4">
                    <div className="font-medium text-gray-800">
                      {category.title}
                    </div>
                    <div className="mt-1 max-w-xs truncate text-xs text-gray-400">
                      {category.description || "بدون توضیحات"}
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-500" dir="ltr">
                    {category.slug}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {category.postCount.toLocaleString("fa-IR")}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-500">
                    {category.createdAt}
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={category.status} />
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/admin/blog-categories/${category.id}`}
                        title="ویرایش"
                        className="rounded-lg p-2 text-gray-500 transition hover:bg-[#edf4e9] hover:text-[#123f35]"
                      >
                        <Pencil size={17} />
                      </Link>

                      <button
                        type="button"
                        onClick={() => toggleStatus(category.id)}
                        className="rounded-lg px-2 py-2 text-xs text-gray-500 transition hover:bg-[#edf4e9] hover:text-[#123f35]"
                      >
                        {category.status === "active"
                          ? "غیرفعال‌سازی"
                          : "فعال‌سازی"}
                      </button>

                      <button
                        type="button"
                        onClick={() => setDeleteTarget(category)}
                        title="حذف"
                        className="rounded-lg p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredCategories.length === 0 && <EmptyState />}
      </div>

      {/* Mobile cards */}
      <div className="space-y-3 md:hidden">
        {filteredCategories.map((category) => (
          <div
            key={category.id}
            className="rounded-2xl border border-[#eae9e3] bg-white p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="font-semibold text-gray-800">
                  {category.title}
                </h3>
                <p className="mt-1 truncate text-xs text-gray-400" dir="ltr">
                  {category.slug}
                </p>
              </div>

              <StatusBadge status={category.status} />
            </div>

            <p className="mt-3 line-clamp-2 text-sm leading-6 text-gray-500">
              {category.description || "بدون توضیحات"}
            </p>

            <div className="mt-4 flex items-center justify-between border-t border-[#f0efe9] pt-3">
              <span className="text-xs text-gray-500">
                {category.postCount.toLocaleString("fa-IR")} مقاله
              </span>

              <div className="flex items-center gap-1">
                <Link
                  href={`/admin/blog-categories/${category.id}`}
                  className="rounded-lg p-2 text-gray-500 hover:bg-[#edf4e9] hover:text-[#123f35]"
                >
                  <Pencil size={17} />
                </Link>

                <button
                  type="button"
                  onClick={() => toggleStatus(category.id)}
                  className="rounded-lg px-2 py-2 text-xs text-gray-500 hover:bg-[#edf4e9]"
                >
                  {category.status === "active" ? "غیرفعال" : "فعال"}
                </button>

                <button
                  type="button"
                  onClick={() => setDeleteTarget(category)}
                  className="rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </div>
          </div>
        ))}

        {filteredCategories.length === 0 && <EmptyState />}
      </div>

      {/* Delete modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-gray-800">حذف دسته‌بندی</h3>
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
              >
                <X size={18} />
              </button>
            </div>

            <p className="mt-4 text-sm leading-7 text-gray-500">
              آیا از حذف دسته‌بندی «{deleteTarget.title}» اطمینان دارید؟ این
              عملیات در نسخه فعلی فقط روی داده‌های نمایشی اعمال می‌شود.
            </p>

            <div className="mt-6 flex gap-2">
              <button
                type="button"
                onClick={deleteCategory}
                className="flex-1 rounded-xl bg-red-600 px-4 py-3 text-sm font-medium text-white hover:bg-red-700"
              >
                حذف دسته‌بندی
              </button>
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="flex-1 rounded-xl border border-[#eae9e3] px-4 py-3 text-sm text-gray-600 hover:bg-gray-50"
              >
                انصراف
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: number;
}) {
  return (
    <div className="rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-5">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf4e9] text-[#123f35]">
          {icon}
        </div>
        <div>
          <p className="text-xs text-gray-500">{label}</p>
          <p className="mt-1 text-xl font-bold text-[#123f35]">
            {value.toLocaleString("fa-IR")}
          </p>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: AdminBlogCategory["status"] }) {
  const active = status === "active";

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
        active ? "bg-[#edf4e9] text-[#456b3d]" : "bg-gray-100 text-gray-500"
      }`}
    >
      {active ? "فعال" : "غیرفعال"}
    </span>
  );
}

function EmptyState() {
  return (
    <div className="rounded-2xl border border-dashed border-[#eae9e3] bg-white px-4 py-12 text-center">
      <Folder className="mx-auto text-gray-300" size={30} />
      <p className="mt-3 text-sm text-gray-500">
        دسته‌بندی‌ای با این مشخصات پیدا نشد.
      </p>
    </div>
  );
}
