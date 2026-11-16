"use client";

import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  Search,
  Plus,
  FileText,
  Eye,
  Pencil,
  Trash2,
  X,
  CalendarDays,
  Menu,
} from "lucide-react";
import type { AdminCmsPage } from "../types/page.types";
import { mockCmsPages } from "../data/pages.mock";

export default function PagesTable() {
  const [pages, setPages] = useState<AdminCmsPage[]>(mockCmsPages);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [deleteTarget, setDeleteTarget] = useState<AdminCmsPage | null>(null);

  const filteredPages = useMemo(() => {
    const query = search.trim().toLowerCase();

    return pages.filter((page) => {
      const matchesSearch =
        !query ||
        page.title.toLowerCase().includes(query) ||
        page.slug.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "all" || page.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [pages, search, statusFilter]);

  const publishedCount = pages.filter(
    (page) => page.status === "published",
  ).length;

  const draftCount = pages.filter((page) => page.status === "draft").length;

  const deletePage = () => {
    if (!deleteTarget) return;

    setPages((current) =>
      current.filter((page) => page.id !== deleteTarget.id),
    );

    setDeleteTarget(null);
  };

  const toggleMenuVisibility = (id: string) => {
    setPages((current) =>
      current.map((page) =>
        page.id === id ? { ...page, showInMenu: !page.showInMenu } : page,
      ),
    );
  };

  return (
    <div className="space-y-6" dir="rtl">
      {/* Heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-[#123f35] sm:text-2xl">
            صفحات سایت
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            محتوای صفحات ثابت فروشگاه را مدیریت کنید.
          </p>
        </div>

        <Link
          href="/admin/pages/new"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123f35] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#1b5547]"
        >
          <Plus size={18} />
          صفحه جدید
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <StatCard
          icon={<FileText size={20} />}
          label="کل صفحات"
          value={pages.length}
        />
        <StatCard
          icon={<Eye size={20} />}
          label="صفحات منتشرشده"
          value={publishedCount}
        />
        <StatCard
          icon={<CalendarDays size={20} />}
          label="پیش‌نویس‌ها"
          value={draftCount}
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
              placeholder="جست‌وجوی عنوان یا نامک صفحه..."
              className="w-full rounded-xl border border-[#eae9e3] py-3 pr-10 pl-4 text-sm outline-none focus:border-[#78936e]"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="rounded-xl border border-[#eae9e3] bg-white px-4 py-3 text-sm outline-none focus:border-[#78936e]"
          >
            <option value="all">همه وضعیت‌ها</option>
            <option value="published">منتشرشده</option>
            <option value="draft">پیش‌نویس</option>
            <option value="scheduled">زمان‌بندی‌شده</option>
          </select>
        </div>
      </div>

      {/* Desktop table */}
      <div className="hidden overflow-hidden rounded-2xl border border-[#eae9e3] bg-white md:block">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-right">
            <thead className="bg-[#f8f8f5] text-xs text-gray-500">
              <tr>
                <th className="px-5 py-4 font-medium">عنوان صفحه</th>
                <th className="px-5 py-4 font-medium">نامک</th>
                <th className="px-5 py-4 font-medium">نویسنده</th>
                <th className="px-5 py-4 font-medium">منوی سایت</th>
                <th className="px-5 py-4 font-medium">آخرین ویرایش</th>
                <th className="px-5 py-4 font-medium">وضعیت</th>
                <th className="px-5 py-4 font-medium">عملیات</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#f0efe9]">
              {filteredPages.map((page) => (
                <tr key={page.id} className="transition hover:bg-[#fcfcfa]">
                  <td className="px-5 py-4">
                    <div className="font-medium text-gray-800">
                      {page.title}
                    </div>
                    <p className="mt-1 max-w-xs truncate text-xs text-gray-400">
                      {page.excerpt}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-500" dir="ltr">
                    /{page.slug}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {page.author}
                  </td>

                  <td className="px-5 py-4">
                    <button
                      type="button"
                      onClick={() => toggleMenuVisibility(page.id)}
                      className={`rounded-full px-3 py-1 text-xs ${
                        page.showInMenu
                          ? "bg-[#edf4e9] text-[#456b3d]"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {page.showInMenu ? "نمایش داده می‌شود" : "مخفی"}
                    </button>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-500">
                    {page.updatedAt}
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={page.status} />
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      <Link
                        href={`/${page.slug}`}
                        target="_blank"
                        title="پیش‌نمایش"
                        className="rounded-lg p-2 text-gray-500 hover:bg-[#edf4e9] hover:text-[#123f35]"
                      >
                        <Eye size={17} />
                      </Link>

                      <Link
                        href={`/admin/pages/${page.id}`}
                        title="ویرایش"
                        className="rounded-lg p-2 text-gray-500 hover:bg-[#edf4e9] hover:text-[#123f35]"
                      >
                        <Pencil size={17} />
                      </Link>

                      <button
                        type="button"
                        onClick={() => setDeleteTarget(page)}
                        title="حذف"
                        className="rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-600"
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

        {filteredPages.length === 0 && <EmptyState />}
      </div>

      {/* Mobile cards */}
      <div className="space-y-3 md:hidden">
        {filteredPages.map((page) => (
          <div
            key={page.id}
            className="rounded-2xl border border-[#eae9e3] bg-white p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="font-semibold text-gray-800">{page.title}</h3>
                <p className="mt-1 truncate text-xs text-gray-400" dir="ltr">
                  /{page.slug}
                </p>
              </div>
              <StatusBadge status={page.status} />
            </div>

            <p className="mt-3 line-clamp-2 text-sm leading-6 text-gray-500">
              {page.excerpt}
            </p>

            <div className="mt-4 flex items-center justify-between border-t border-[#f0efe9] pt-3">
              <button
                type="button"
                onClick={() => toggleMenuVisibility(page.id)}
                className="flex items-center gap-1.5 text-xs text-gray-500"
              >
                <Menu size={15} />
                {page.showInMenu ? "نمایش در منو" : "عدم نمایش در منو"}
              </button>

              <div className="flex items-center gap-1">
                <Link
                  href={`/${page.slug}`}
                  target="_blank"
                  className="rounded-lg p-2 text-gray-500 hover:bg-[#edf4e9]"
                >
                  <Eye size={17} />
                </Link>

                <Link
                  href={`/admin/pages/${page.id}`}
                  className="rounded-lg p-2 text-gray-500 hover:bg-[#edf4e9]"
                >
                  <Pencil size={17} />
                </Link>

                <button
                  type="button"
                  onClick={() => setDeleteTarget(page)}
                  className="rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </div>
          </div>
        ))}

        {filteredPages.length === 0 && <EmptyState />}
      </div>

      {/* Delete modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-gray-800">حذف صفحه</h3>
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
              >
                <X size={18} />
              </button>
            </div>

            <p className="mt-4 text-sm leading-7 text-gray-500">
              آیا از حذف صفحه «{deleteTarget.title}» اطمینان دارید؟
            </p>

            <div className="mt-6 flex gap-2">
              <button
                type="button"
                onClick={deletePage}
                className="flex-1 rounded-xl bg-red-600 px-4 py-3 text-sm font-medium text-white hover:bg-red-700"
              >
                حذف صفحه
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

function StatusBadge({ status }: { status: AdminCmsPage["status"] }) {
  const styles = {
    published: "bg-[#edf4e9] text-[#456b3d]",
    draft: "bg-gray-100 text-gray-500",
    scheduled: "bg-amber-50 text-amber-700",
  };

  const labels = {
    published: "منتشرشده",
    draft: "پیش‌نویس",
    scheduled: "زمان‌بندی‌شده",
  };

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${styles[status]}`}
    >
      {labels[status]}
    </span>
  );
}

function EmptyState() {
  return (
    <div className="px-4 py-12 text-center">
      <FileText className="mx-auto text-gray-300" size={30} />
      <p className="mt-3 text-sm text-gray-500">
        صفحه‌ای با این مشخصات پیدا نشد.
      </p>
    </div>
  );
}
