"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  FolderTree,
  Package,
  X,
  AlertCircle,
} from "lucide-react";

import type {
  AdminCategory,
  AdminCategoryStatus,
} from "../types/category.types";

import { mockAdminCategories } from "../data/categories.mock";

const statusLabels: Record<AdminCategoryStatus, string> = {
  active: "فعال",
  inactive: "غیرفعال",
};

const statusStyles: Record<AdminCategoryStatus, string> = {
  active: "bg-[#edf4e9] text-[#315b3d]",
  inactive: "bg-gray-100 text-gray-500",
};

export default function CategoriesTable() {
  const [categories, setCategories] = useState(mockAdminCategories);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryToDelete, setCategoryToDelete] =
    useState<AdminCategory | null>(null);
  const [notice, setNotice] = useState("");

  const filteredCategories = useMemo(() => {
    return categories.filter((category) => {
      const searchMatch =
        category.title.includes(search) ||
        category.slug.toLowerCase().includes(search.toLowerCase()) ||
        category.id.toLowerCase().includes(search.toLowerCase());

      const statusMatch =
        statusFilter === "all" || category.status === statusFilter;

      return searchMatch && statusMatch;
    });
  }, [categories, search, statusFilter]);

  const activeCount = categories.filter(
    (item) => item.status === "active",
  ).length;

  const inactiveCount = categories.length - activeCount;

  const totalProducts = categories.reduce(
    (total, item) => total + item.productCount,
    0,
  );

  const deleteCategory = () => {
    if (!categoryToDelete) return;

    setCategories((current) =>
      current.filter((item) => item.id !== categoryToDelete.id),
    );

    setNotice(`دسته‌بندی «${categoryToDelete.title}» از لیست حذف شد.`);
    setCategoryToDelete(null);
  };

  const toggleStatus = (category: AdminCategory) => {
    const nextStatus = category.status === "active" ? "inactive" : "active";

    setCategories((current) =>
      current.map((item) =>
        item.id === category.id ? { ...item, status: nextStatus } : item,
      ),
    );

    setNotice(`وضعیت دسته‌بندی «${category.title}» تغییر کرد.`);
  };

  return (
    <div className="space-y-6">
      {/* Heading */}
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

      {/* Notice */}
      {notice && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 rounded-xl border border-[#dce8d6] bg-[#edf4e9] px-4 py-3 text-sm text-[#315b3d]"
        >
          <span>{notice}</span>
          <button
            type="button"
            onClick={() => setNotice("")}
            aria-label="بستن پیام"
          >
            <X size={17} />
          </button>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          title="کل دسته‌بندی‌ها"
          value={categories.length}
          icon={<FolderTree size={20} />}
        />
        <StatCard
          title="دسته‌بندی فعال"
          value={activeCount}
          icon={<FolderTree size={20} />}
        />
        <StatCard
          title="مجموع محصولات"
          value={totalProducts}
          icon={<Package size={20} />}
        />
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#eae9e3] bg-white p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="جست‌وجوی نام، شناسه یا آدرس دسته‌بندی..."
            className="w-full rounded-xl border border-[#eae9e3] py-3 pl-4 pr-10 text-sm outline-none transition focus:border-[#78936e]"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-[#eae9e3] bg-white px-4 py-3 text-sm text-gray-600 outline-none focus:border-[#78936e]"
        >
          <option value="all">همه وضعیت‌ها</option>
          <option value="active">فعال</option>
          <option value="inactive">غیرفعال</option>
        </select>
      </div>

      {/* Desktop table */}
      <div className="hidden overflow-hidden rounded-2xl border border-[#eae9e3] bg-white md:block">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-right">
            <thead className="bg-[#fafbf8] text-xs text-gray-500">
              <tr>
                <th className="px-5 py-4 font-medium">دسته‌بندی</th>
                <th className="px-5 py-4 font-medium">آدرس</th>
                <th className="px-5 py-4 font-medium">دسته‌بندی والد</th>
                <th className="px-5 py-4 font-medium">تعداد محصول</th>
                <th className="px-5 py-4 font-medium">وضعیت</th>
                <th className="px-5 py-4 font-medium">عملیات</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#f0f0eb]">
              {filteredCategories.map((category) => (
                <tr key={category.id} className="transition hover:bg-[#fcfcfa]">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <CategoryThumbnail category={category} />
                      <div>
                        <p className="text-sm font-medium text-gray-800">
                          {category.title}
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                          {category.id}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td
                    dir="ltr"
                    className="px-5 py-4 text-right text-xs text-gray-500"
                  >
                    {category.slug}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-500">
                    {categories.find((item) => item.id === category.parentId)
                      ?.title ?? "—"}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {category.productCount.toLocaleString("fa-IR")}
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={category.status} />
                  </td>

                  <td className="px-5 py-4">
                    <CategoryActions
                      category={category}
                      onToggle={() => toggleStatus(category)}
                      onDelete={() => setCategoryToDelete(category)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredCategories.length === 0 && <EmptyState />}

        <div className="border-t border-[#f0f0eb] px-5 py-4 text-xs text-gray-400">
          نمایش {filteredCategories.length.toLocaleString("fa-IR")} از{" "}
          {categories.length.toLocaleString("fa-IR")} دسته‌بندی
          {inactiveCount > 0 && (
            <span className="mr-3">
              · {inactiveCount.toLocaleString("fa-IR")} دسته‌بندی غیرفعال
            </span>
          )}
        </div>
      </div>

      {/* Mobile cards */}
      <div className="space-y-3 md:hidden">
        {filteredCategories.map((category) => (
          <div
            key={category.id}
            className="rounded-2xl border border-[#eae9e3] bg-white p-4"
          >
            <div className="flex items-start gap-3">
              <CategoryThumbnail category={category} />

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-medium text-gray-800">{category.title}</p>
                  <StatusBadge status={category.status} />
                </div>

                <p
                  dir="ltr"
                  className="mt-1 truncate text-right text-xs text-gray-400"
                >
                  {category.slug}
                </p>

                <p className="mt-2 text-xs text-gray-500">
                  {category.productCount.toLocaleString("fa-IR")} محصول
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-[#f0f0eb] pt-3">
              <button
                type="button"
                onClick={() => toggleStatus(category)}
                className="text-xs text-gray-500 transition hover:text-[#123f35]"
              >
                {category.status === "active" ? "غیرفعال کردن" : "فعال کردن"}
              </button>

              <CategoryActions
                category={category}
                onToggle={() => toggleStatus(category)}
                onDelete={() => setCategoryToDelete(category)}
              />
            </div>
          </div>
        ))}

        {filteredCategories.length === 0 && <EmptyState />}
      </div>

      {/* Delete modal */}
      {categoryToDelete && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setCategoryToDelete(null);
            }
          }}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-category-title"
            className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-red-50 text-red-500">
              <AlertCircle size={24} />
            </div>

            <h2 id="delete-category-title" className="font-bold text-gray-800">
              حذف دسته‌بندی
            </h2>

            <p className="mt-2 text-sm leading-7 text-gray-500">
              آیا از حذف دسته‌بندی «{categoryToDelete.title}» مطمئنی؟ این عملیات
              در دیتای نمایشی انجام می‌شود.
            </p>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setCategoryToDelete(null)}
                className="flex-1 rounded-xl border border-[#eae9e3] px-4 py-3 text-sm text-gray-600"
              >
                انصراف
              </button>

              <button
                type="button"
                onClick={deleteCategory}
                className="flex-1 rounded-xl bg-red-500 px-4 py-3 text-sm font-medium text-white transition hover:bg-red-600"
              >
                حذف دسته‌بندی
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-[#eae9e3] bg-white p-5">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500">{title}</span>
        <span className="flex size-10 items-center justify-center rounded-xl bg-[#edf4e9] text-[#315b3d]">
          {icon}
        </span>
      </div>
      <p className="mt-4 text-2xl font-bold text-[#123f35]">
        {value.toLocaleString("fa-IR")}
      </p>
    </div>
  );
}

function CategoryThumbnail({ category }: { category: AdminCategory }) {
  return (
    <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#f6f6f1]">
      {category.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={category.image}
          alt={category.title}
          className="size-full object-cover"
        />
      ) : (
        <FolderTree size={21} className="text-[#78936e]" />
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: AdminCategoryStatus }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs ${statusStyles[status]}`}
    >
      {statusLabels[status]}
    </span>
  );
}

function CategoryActions({
  category,
  onToggle,
  onDelete,
}: {
  category: AdminCategory;
  onToggle: () => void;
  onDelete: () => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <Link
        href={`/admin/categories/${category.id}`}
        aria-label="ویرایش دسته‌بندی"
        className="flex size-9 items-center justify-center rounded-lg text-gray-400 transition hover:bg-[#edf4e9] hover:text-[#315b3d]"
      >
        <Pencil size={16} />
      </Link>

      <button
        type="button"
        onClick={onToggle}
        title={category.status === "active" ? "غیرفعال کردن" : "فعال کردن"}
        className="rounded-lg px-2 py-2 text-xs text-gray-500 transition hover:bg-[#f6f6f1]"
      >
        {category.status === "active" ? "غیرفعال" : "فعال"}
      </button>

      <button
        type="button"
        onClick={onDelete}
        aria-label="حذف دسته‌بندی"
        className="flex size-9 items-center justify-center rounded-lg text-gray-400 transition hover:bg-red-50 hover:text-red-500"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center px-5 py-12 text-center">
      <FolderTree size={32} className="text-gray-300" />
      <p className="mt-3 text-sm font-medium text-gray-600">
        دسته‌بندی‌ای پیدا نشد
      </p>
      <p className="mt-1 text-xs text-gray-400">
        عبارت جست‌وجو یا فیلترها را تغییر بده.
      </p>
    </div>
  );
}
