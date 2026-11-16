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
} from "lucide-react";

import { mockPosts } from "../data/posts.mock";
import type { AdminPost, PostStatus } from "../types/blog.types";

type StatusFilter = "all" | PostStatus;

const statusLabels: Record<PostStatus, string> = {
  published: "منتشر شده",
  draft: "پیش‌نویس",
  scheduled: "زمان‌بندی شده",
};

const statusStyles: Record<PostStatus, string> = {
  published: "bg-green-50 text-green-700",
  draft: "bg-gray-100 text-gray-600",
  scheduled: "bg-blue-50 text-blue-700",
};

function formatDate(value?: string) {
  if (!value) return "—";

  return new Intl.DateTimeFormat("fa-IR").format(new Date(`${value}T12:00:00`));
}

export default function PostsTable() {
  const [posts, setPosts] = useState(mockPosts);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [selectedPost, setSelectedPost] = useState<AdminPost | null>(null);
  const [notice, setNotice] = useState("");

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesSearch =
        post.title.toLowerCase().includes(search.toLowerCase()) ||
        post.slug.toLowerCase().includes(search.toLowerCase()) ||
        post.categoryTitle.includes(search);

      const matchesStatus =
        statusFilter === "all" || post.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [posts, search, statusFilter]);

  const publishedCount = posts.filter(
    (post) => post.status === "published",
  ).length;

  const draftCount = posts.filter((post) => post.status === "draft").length;

  const totalViews = posts.reduce((sum, post) => sum + post.views, 0);

  const handleDelete = () => {
    if (!selectedPost) return;

    setPosts((current) =>
      current.filter((post) => post.id !== selectedPost.id),
    );

    setNotice(`مقاله «${selectedPost.title}» حذف شد.`);
    setSelectedPost(null);
  };

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold text-[#123f35] sm:text-2xl">
            مدیریت مقالات
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            مقالات و محتوای آموزشی فروشگاه را مدیریت کنید.
          </p>
        </div>

        <Link
          href="/admin/blog/new"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123f35] px-4 py-3 text-sm font-medium text-white hover:bg-[#0d3028]"
        >
          <Plus size={18} />
          مقاله جدید
        </Link>
      </div>

      {notice && (
        <div className="flex items-center justify-between rounded-xl border border-green-100 bg-green-50 px-4 py-3 text-sm text-green-800">
          <span>{notice}</span>
          <button onClick={() => setNotice("")} aria-label="بستن پیام">
            <X size={17} />
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="کل مقالات" value={posts.length} icon={<FileText />} />
        <StatCard title="منتشر شده" value={publishedCount} icon={<Eye />} />
        <StatCard title="پیش‌نویس" value={draftCount} icon={<Pencil />} />
        <StatCard title="مجموع بازدید" value={totalViews} icon={<Eye />} />
      </div>

      <div className="rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search
              size={18}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="جستجوی عنوان، نامک یا دسته‌بندی..."
              className="w-full rounded-xl border border-[#eae9e3] py-3 pr-10 pl-3 text-sm outline-none focus:border-[#78936e]"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1">
            {(
              [
                ["all", "همه"],
                ["published", "منتشر شده"],
                ["draft", "پیش‌نویس"],
                ["scheduled", "زمان‌بندی شده"],
              ] as [StatusFilter, string][]
            ).map(([value, label]) => (
              <button
                key={value}
                onClick={() => setStatusFilter(value)}
                className={`shrink-0 rounded-lg px-3 py-2 text-xs transition ${
                  statusFilter === value
                    ? "bg-[#123f35] text-white"
                    : "bg-[#f7f7f3] text-gray-600 hover:bg-[#edf4e9]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 hidden overflow-x-auto md:block">
          <table className="w-full min-w-[850px] text-right text-sm">
            <thead>
              <tr className="border-b border-[#eae9e3] text-xs text-gray-500">
                <th className="px-3 py-4 font-medium">مقاله</th>
                <th className="px-3 py-4 font-medium">دسته‌بندی</th>
                <th className="px-3 py-4 font-medium">نویسنده</th>
                <th className="px-3 py-4 font-medium">بازدید</th>
                <th className="px-3 py-4 font-medium">تاریخ</th>
                <th className="px-3 py-4 font-medium">وضعیت</th>
                <th className="px-3 py-4 font-medium">عملیات</th>
              </tr>
            </thead>

            <tbody>
              {filteredPosts.map((post) => (
                <tr
                  key={post.id}
                  className="border-b border-[#f0efe9] last:border-0"
                >
                  <td className="px-3 py-4">
                    <div className="flex items-center gap-3">
                      <PostThumbnail />
                      <div className="max-w-64">
                        <p className="line-clamp-2 font-semibold text-[#123f35]">
                          {post.title}
                        </p>
                        <p className="mt-1 truncate text-xs text-gray-400">
                          /blog/{post.slug}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-3 py-4 text-gray-600">
                    {post.categoryTitle}
                  </td>

                  <td className="px-3 py-4 text-gray-600">{post.author}</td>

                  <td className="px-3 py-4 text-gray-600">
                    {post.views.toLocaleString("fa-IR")}
                  </td>

                  <td className="px-3 py-4 text-xs text-gray-500">
                    {formatDate(post.updatedAt)}
                  </td>

                  <td className="px-3 py-4">
                    <StatusBadge status={post.status} />
                  </td>

                  <td className="px-3 py-4">
                    <div className="flex items-center gap-1">
                      <Link
                        href={`/admin/blog/${post.id}`}
                        title="ویرایش"
                        className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                      >
                        <Pencil size={16} />
                      </Link>
                      <button
                        onClick={() => setSelectedPost(post)}
                        title="حذف"
                        className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredPosts.length === 0 && <EmptyState />}
        </div>

        <div className="mt-4 space-y-3 md:hidden">
          {filteredPosts.map((post) => (
            <div
              key={post.id}
              className="rounded-xl border border-[#eae9e3] p-4"
            >
              <div className="flex items-start gap-3">
                <PostThumbnail />
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-2 text-sm font-semibold text-[#123f35]">
                    {post.title}
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    {post.categoryTitle}
                  </p>
                  <div className="mt-2">
                    <StatusBadge status={post.status} />
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-gray-500">
                <span className="flex items-center gap-1">
                  <Eye size={14} />
                  {post.views.toLocaleString("fa-IR")} بازدید
                </span>
                <span className="flex items-center gap-1">
                  <CalendarDays size={14} />
                  {formatDate(post.updatedAt)}
                </span>
              </div>

              <div className="mt-4 flex justify-end gap-2 border-t border-[#f0efe9] pt-3">
                <Link
                  href={`/admin/blog/${post.id}`}
                  className="flex items-center gap-1 rounded-lg bg-[#edf4e9] px-3 py-2 text-xs text-[#123f35]"
                >
                  <Pencil size={14} />
                  ویرایش
                </Link>
                <button
                  onClick={() => setSelectedPost(post)}
                  className="flex items-center gap-1 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600"
                >
                  <Trash2 size={14} />
                  حذف
                </button>
              </div>
            </div>
          ))}

          {filteredPosts.length === 0 && <EmptyState />}
        </div>
      </div>

      {selectedPost && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-[#123f35]">حذف مقاله</h2>
              <button onClick={() => setSelectedPost(null)} aria-label="بستن">
                <X size={19} />
              </button>
            </div>

            <p className="mt-4 text-sm leading-7 text-gray-600">
              آیا از حذف مقاله{" "}
              <strong className="text-[#123f35]">{selectedPost.title}</strong>{" "}
              مطمئن هستید؟
            </p>

            <div className="mt-6 flex gap-2">
              <button
                onClick={() => setSelectedPost(null)}
                className="flex-1 rounded-xl border border-[#eae9e3] py-3 text-sm"
              >
                انصراف
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 rounded-xl bg-red-600 py-3 text-sm text-white"
              >
                حذف مقاله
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
  icon: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500">{title}</span>
        <span className="rounded-xl bg-[#edf4e9] p-2 text-[#123f35]">
          {icon}
        </span>
      </div>
      <p className="mt-4 text-2xl font-bold text-[#123f35]">
        {value.toLocaleString("fa-IR")}
      </p>
    </div>
  );
}

function PostThumbnail() {
  return (
    <div className="flex h-14 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#edf4e9] text-[#78936e]">
      <FileText size={22} />
    </div>
  );
}

function StatusBadge({ status }: { status: PostStatus }) {
  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium ${statusStyles[status]}`}
    >
      {statusLabels[status]}
    </span>
  );
}

function EmptyState() {
  return (
    <div className="py-12 text-center text-sm text-gray-400">
      <FileText className="mx-auto mb-3" size={30} />
      مقاله‌ای با این مشخصات پیدا نشد.
    </div>
  );
}
