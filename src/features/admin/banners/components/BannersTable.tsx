"use client";

import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  Search,
  Plus,
  Image as ImageIcon,
  Pencil,
  Trash2,
  X,
  ExternalLink,
} from "lucide-react";
import type { AdminBanner } from "../types/banner.types";
import { mockBanners } from "../data/banners.mock";

export default function BannersTable() {
  const [banners, setBanners] = useState<AdminBanner[]>(mockBanners);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [placementFilter, setPlacementFilter] = useState("all");
  const [deleteTarget, setDeleteTarget] = useState<AdminBanner | null>(null);

  const filteredBanners = useMemo(() => {
    const query = search.trim().toLowerCase();

    return banners
      .filter((banner) => {
        const matchesSearch =
          !query ||
          banner.title.toLowerCase().includes(query) ||
          (banner.description?.toLowerCase().includes(query) ?? false);

        const matchesStatus =
          statusFilter === "all" || banner.status === statusFilter;

        const matchesPlacement =
          placementFilter === "all" || banner.placement === placementFilter;

        return matchesSearch && matchesStatus && matchesPlacement;
      })
      .sort((a, b) => a.sortOrder - b.sortOrder);
  }, [banners, search, statusFilter, placementFilter]);

  const activeCount = banners.filter(
    (banner) => banner.status === "active",
  ).length;

  const scheduledCount = banners.filter(
    (banner) => banner.status === "scheduled",
  ).length;

  const toggleStatus = (id: number) => {
    setBanners((current) =>
      current.map((banner) =>
        banner.id === id
          ? {
              ...banner,
              status: banner.status === "active" ? "inactive" : "active",
            }
          : banner,
      ),
    );
  };

  const deleteBanner = () => {
    if (!deleteTarget) return;

    setBanners((current) =>
      current.filter((banner) => banner.id !== deleteTarget.id),
    );

    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6" dir="rtl">
      {/* Heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-[#123f35] sm:text-2xl">
            بنرهای سایت
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            تصاویر تبلیغاتی و بنرهای بخش‌های مختلف سایت را مدیریت کنید.
          </p>
        </div>

        <Link
          href="/admin/banners/new"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123f35] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#1b5547]"
        >
          <Plus size={18} />
          بنر جدید
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <StatCard
          icon={<ImageIcon size={20} />}
          label="کل بنرها"
          value={banners.length}
        />
        <StatCard
          icon={<ImageIcon size={20} />}
          label="بنرهای فعال"
          value={activeCount}
        />
        <StatCard
          icon={<ImageIcon size={20} />}
          label="زمان‌بندی‌شده"
          value={scheduledCount}
        />
      </div>

      {/* Filters */}
      <div className="rounded-2xl border border-[#eae9e3] bg-white p-4">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="relative md:col-span-1">
            <Search
              size={18}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="جست‌وجوی عنوان بنر..."
              className="w-full rounded-xl border border-[#eae9e3] py-3 pr-10 pl-4 text-sm outline-none focus:border-[#78936e]"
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
            <option value="scheduled">زمان‌بندی‌شده</option>
          </select>

          <select
            value={placementFilter}
            onChange={(event) => setPlacementFilter(event.target.value)}
            className="rounded-xl border border-[#eae9e3] bg-white px-4 py-3 text-sm outline-none focus:border-[#78936e]"
          >
            <option value="all">همه جایگاه‌ها</option>
            <option value="hero">بنر اصلی</option>
            <option value="middle">بخش میانی</option>
            <option value="bottom">بخش پایینی</option>
            <option value="sidebar">سایدبار</option>
          </select>
        </div>
      </div>

      {/* Desktop table */}
      <div className="hidden overflow-hidden rounded-2xl border border-[#eae9e3] bg-white md:block">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-right">
            <thead className="bg-[#f8f8f5] text-xs text-gray-500">
              <tr>
                <th className="px-5 py-4 font-medium">بنر</th>
                <th className="px-5 py-4 font-medium">جایگاه</th>
                <th className="px-5 py-4 font-medium">ترتیب</th>
                <th className="px-5 py-4 font-medium">بازه نمایش</th>
                <th className="px-5 py-4 font-medium">وضعیت</th>
                <th className="px-5 py-4 font-medium">عملیات</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#f0efe9]">
              {filteredBanners.map((banner) => (
                <tr key={banner.id} className="transition hover:bg-[#fcfcfa]">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <BannerThumbnail src={banner.desktopImage} />
                      <div className="min-w-0">
                        <p className="font-medium text-gray-800">
                          {banner.title}
                        </p>
                        <p className="mt-1 max-w-xs truncate text-xs text-gray-400">
                          {banner.description}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {placementLabel(banner.placement)}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {banner.sortOrder.toLocaleString("fa-IR")}
                  </td>

                  <td className="px-5 py-4 text-xs text-gray-500" dir="ltr">
                    {banner.startsAt
                      ? new Date(banner.startsAt).toLocaleDateString("fa-IR")
                      : "بدون محدودیت"}{" "}
                    تا{" "}
                    {banner.endsAt
                      ? new Date(banner.endsAt).toLocaleDateString("fa-IR")
                      : "بدون محدودیت"}
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={banner.status} />
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      <a
                        href={banner.link ?? undefined}
                        target="_blank"
                        rel="noreferrer"
                        title="مشاهده لینک مقصد"
                        className="rounded-lg p-2 text-gray-500 hover:bg-[#edf4e9] hover:text-[#123f35]"
                      >
                        <ExternalLink size={17} />
                      </a>

                      <Link
                        href={`/admin/banners/${banner.id}`}
                        title="ویرایش"
                        className="rounded-lg p-2 text-gray-500 hover:bg-[#edf4e9] hover:text-[#123f35]"
                      >
                        <Pencil size={17} />
                      </Link>

                      <button
                        type="button"
                        onClick={() => toggleStatus(banner.id)}
                        className="rounded-lg px-2 py-2 text-xs text-gray-500 hover:bg-[#edf4e9] hover:text-[#123f35]"
                      >
                        {banner.status === "active" ? "غیرفعال" : "فعال"}
                      </button>

                      <button
                        type="button"
                        onClick={() => setDeleteTarget(banner)}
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

        {filteredBanners.length === 0 && <EmptyState />}
      </div>

      {/* Mobile cards */}
      <div className="space-y-3 md:hidden">
        {filteredBanners.map((banner) => (
          <div
            key={banner.id}
            className="rounded-2xl border border-[#eae9e3] bg-white p-4"
          >
            <div className="flex gap-3">
              <BannerThumbnail src={banner.desktopImage} />

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-semibold text-gray-800">
                    {banner.title}
                  </h3>
                  <StatusBadge status={banner.status} />
                </div>
                <p className="mt-1 text-xs text-gray-400">
                  {placementLabel(banner.placement)}
                </p>
                <p className="mt-2 line-clamp-2 text-sm text-gray-500">
                  {banner.description}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-[#f0efe9] pt-3">
              <span className="text-xs text-gray-500">
                ترتیب: {banner.sortOrder.toLocaleString("fa-IR")}
              </span>

              <div className="flex items-center gap-1">
                <Link
                  href={`/admin/banners/${banner.id}`}
                  className="rounded-lg p-2 text-gray-500 hover:bg-[#edf4e9]"
                >
                  <Pencil size={17} />
                </Link>

                <button
                  type="button"
                  onClick={() => toggleStatus(banner.id)}
                  className="rounded-lg px-2 py-2 text-xs text-gray-500 hover:bg-[#edf4e9]"
                >
                  {banner.status === "active" ? "غیرفعال" : "فعال"}
                </button>

                <button
                  type="button"
                  onClick={() => setDeleteTarget(banner)}
                  className="rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </div>
          </div>
        ))}

        {filteredBanners.length === 0 && <EmptyState />}
      </div>

      {/* Delete modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-gray-800">حذف بنر</h3>
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
              >
                <X size={18} />
              </button>
            </div>

            <p className="mt-4 text-sm leading-7 text-gray-500">
              آیا از حذف بنر «{deleteTarget.title}» اطمینان دارید؟
            </p>

            <div className="mt-6 flex gap-2">
              <button
                type="button"
                onClick={deleteBanner}
                className="flex-1 rounded-xl bg-red-600 px-4 py-3 text-sm font-medium text-white hover:bg-red-700"
              >
                حذف بنر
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

function BannerThumbnail({ src }: { src: string }) {
  return (
    <div className="flex h-16 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#edf4e9]">
      <img
        src={src}
        alt=""
        className="h-full w-full object-cover"
        onError={(event) => {
          event.currentTarget.style.display = "none";
        }}
      />
      <ImageIcon size={22} className="text-[#78936e]" />
    </div>
  );
}

function placementLabel(placement: AdminBanner["placement"]) {
  const labels = {
    hero: "بنر اصلی",
    middle: "بخش میانی",
    bottom: "بخش پایینی",
    sidebar: "سایدبار",
  };

  return labels[placement];
}

function StatusBadge({ status }: { status: AdminBanner["status"] }) {
  const styles = {
    active: "bg-[#edf4e9] text-[#456b3d]",
    inactive: "bg-gray-100 text-gray-500",
    scheduled: "bg-amber-50 text-amber-700",
  };

  const labels = {
    active: "فعال",
    inactive: "غیرفعال",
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
      <ImageIcon className="mx-auto text-gray-300" size={30} />
      <p className="mt-3 text-sm text-gray-500">بنری با این مشخصات پیدا نشد.</p>
    </div>
  );
}
