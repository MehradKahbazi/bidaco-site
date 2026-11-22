"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  SlidersHorizontal,
  X,
  AlertCircle,
} from "lucide-react";

import type {
  MockAdminAttribute,
  MockAttributeType,
} from "../types/attribute.mock.types";

import { mockAdminAttributes } from "../data/attributes.mock";

const typeLabels: Record<MockAttributeType, string> = {
  text: "متنی",
  number: "عددی",
  select: "انتخابی",
  multiselect: "چندانتخابی",
};

export default function AttributesTable() {
  const [attributes, setAttributes] = useState(mockAdminAttributes);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [attributeToDelete, setAttributeToDelete] =
    useState<MockAdminAttribute  | null>(null);
  const [notice, setNotice] = useState("");

  const filteredAttributes = useMemo(() => {
    return attributes.filter((attribute) => {
      const searchMatch =
        attribute.name.includes(search) ||
        attribute.slug.toLowerCase().includes(search.toLowerCase()) ||
        attribute.id.toLowerCase().includes(search.toLowerCase());

      const typeMatch = typeFilter === "all" || attribute.type === typeFilter;

      const statusMatch =
        statusFilter === "all" || attribute.status === statusFilter;

      return searchMatch && typeMatch && statusMatch;
    });
  }, [attributes, search, typeFilter, statusFilter]);

  const activeCount = attributes.filter(
    (item) => item.status === "active",
  ).length;

  const filterableCount = attributes.filter((item) => item.isFilterable).length;

  const deleteAttribute = () => {
    if (!attributeToDelete) return;

    setAttributes((current) =>
      current.filter((item) => item.id !== attributeToDelete.id),
    );

    setNotice(`ویژگی «${attributeToDelete.name}» حذف شد.`);
    setAttributeToDelete(null);
  };

  const toggleStatus = (attribute: MockAdminAttribute ) => {
    const nextStatus = attribute.status === "active" ? "inactive" : "active";

    setAttributes((current) =>
      current.map((item) =>
        item.id === attribute.id ? { ...item, status: nextStatus } : item,
      ),
    );

    setNotice(`وضعیت ویژگی «${attribute.name}» تغییر کرد.`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-[#123f35] sm:text-2xl">
            ویژگی‌های محصولات
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            تعریف مشخصات و فیلترهای قابل استفاده برای محصولات
          </p>
        </div>

        <Link
          href="/admin/attributes/new"
          className="inline-flex items-center gap-2 rounded-xl bg-[#123f35] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#1b5548]"
        >
          <Plus size={17} />
          ویژگی جدید
        </Link>
      </div>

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

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard title="کل ویژگی‌ها" value={attributes.length} />
        <StatCard title="ویژگی‌های فعال" value={activeCount} />
        <StatCard title="قابل استفاده در فیلتر" value={filterableCount} />
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-[#eae9e3] bg-white p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="جست‌وجوی نام، شناسه یا کلید..."
            className="w-full rounded-xl border border-[#eae9e3] py-3 pl-4 pr-10 text-sm outline-none focus:border-[#78936e]"
          />
        </div>

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="rounded-xl border border-[#eae9e3] bg-white px-4 py-3 text-sm text-gray-600 outline-none focus:border-[#78936e]"
        >
          <option value="all">همه نوع‌ها</option>
          <option value="text">متنی</option>
          <option value="number">عددی</option>
          <option value="select">انتخابی</option>
          <option value="multiselect">چندانتخابی</option>
        </select>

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
                <th className="px-5 py-4 font-medium">ویژگی</th>
                <th className="px-5 py-4 font-medium">نوع ورودی</th>
                <th className="px-5 py-4 font-medium">مقادیر</th>
                <th className="px-5 py-4 font-medium">قابل فیلتر</th>
                <th className="px-5 py-4 font-medium">وضعیت</th>
                <th className="px-5 py-4 font-medium">عملیات</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#f0f0eb]">
              {filteredAttributes.map((attribute) => (
                <tr
                  key={attribute.id}
                  className="transition hover:bg-[#fcfcfa]"
                >
                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-gray-800">
                      {attribute.name}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      {attribute.id} · {attribute.slug}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {typeLabels[attribute.type]}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {attribute.values.length
                      ? `${attribute.values.length.toLocaleString("fa-IR")} مقدار`
                      : "—"}
                  </td>

                  <td className="px-5 py-4">
                    <BooleanLabel value={attribute.isFilterable} />
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={attribute.status} />
                  </td>

                  <td className="px-5 py-4">
                    <AttributeActions
                      attribute={attribute}
                      onToggle={() => toggleStatus(attribute)}
                      onDelete={() => setAttributeToDelete(attribute)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredAttributes.length === 0 && <EmptyState />}

        <div className="border-t border-[#f0f0eb] px-5 py-4 text-xs text-gray-400">
          نمایش {filteredAttributes.length.toLocaleString("fa-IR")} از{" "}
          {attributes.length.toLocaleString("fa-IR")} ویژگی
        </div>
      </div>

      {/* Mobile cards */}
      <div className="space-y-3 md:hidden">
        {filteredAttributes.map((attribute) => (
          <div
            key={attribute.id}
            className="rounded-2xl border border-[#eae9e3] bg-white p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-medium text-gray-800">{attribute.name}</p>
                <p dir="ltr" className="mt-1 text-right text-xs text-gray-400">
                  {attribute.slug}
                </p>
              </div>
              <StatusBadge status={attribute.status} />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#f0f0eb] pt-3 text-xs">
              <InfoItem label="نوع ورودی" value={typeLabels[attribute.type]} />
              <InfoItem
                label="تعداد مقادیر"
                value={attribute.values.length.toLocaleString("fa-IR")}
              />
              <InfoItem
                label="قابل فیلتر"
                value={attribute.isFilterable ? "بله" : "خیر"}
              />
              <InfoItem
                label="ضروری"
                value={attribute.isRequired ? "بله" : "خیر"}
              />
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-[#f0f0eb] pt-3">
              <button
                type="button"
                onClick={() => toggleStatus(attribute)}
                className="text-xs text-gray-500 hover:text-[#123f35]"
              >
                {attribute.status === "active" ? "غیرفعال کردن" : "فعال کردن"}
              </button>

              <AttributeActions
                attribute={attribute}
                onToggle={() => toggleStatus(attribute)}
                onDelete={() => setAttributeToDelete(attribute)}
              />
            </div>
          </div>
        ))}

        {filteredAttributes.length === 0 && <EmptyState />}
      </div>

      {attributeToDelete && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setAttributeToDelete(null);
            }
          }}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-attribute-title"
            className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-red-50 text-red-500">
              <AlertCircle size={24} />
            </div>

            <h2 id="delete-attribute-title" className="font-bold text-gray-800">
              حذف ویژگی
            </h2>

            <p className="mt-2 text-sm leading-7 text-gray-500">
              آیا از حذف ویژگی «{attributeToDelete.name}» مطمئنی؟
            </p>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setAttributeToDelete(null)}
                className="flex-1 rounded-xl border border-[#eae9e3] px-4 py-3 text-sm text-gray-600"
              >
                انصراف
              </button>

              <button
                type="button"
                onClick={deleteAttribute}
                className="flex-1 rounded-xl bg-red-500 px-4 py-3 text-sm font-medium text-white hover:bg-red-600"
              >
                حذف ویژگی
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value }: { title: string; value: number }) {
  return (
    <div className="rounded-2xl border border-[#eae9e3] bg-white p-5">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm text-gray-500">{title}</span>
        <span className="flex size-10 items-center justify-center rounded-xl bg-[#edf4e9] text-[#315b3d]">
          <SlidersHorizontal size={19} />
        </span>
      </div>
      <p className="mt-4 text-2xl font-bold text-[#123f35]">
        {value.toLocaleString("fa-IR")}
      </p>
    </div>
  );
}

function BooleanLabel({ value }: { value: boolean }) {
  return (
    <span className={`text-xs ${value ? "text-[#315b3d]" : "text-gray-400"}`}>
      {value ? "بله" : "خیر"}
    </span>
  );
}

function StatusBadge({ status }: { status: MockAdminAttribute ["status"] }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs ${
        status === "active"
          ? "bg-[#edf4e9] text-[#315b3d]"
          : "bg-gray-100 text-gray-500"
      }`}
    >
      {status === "active" ? "فعال" : "غیرفعال"}
    </span>
  );
}

function AttributeActions({
  attribute,
  onToggle,
  onDelete,
}: {
  attribute: MockAdminAttribute ;
  onToggle: () => void;
  onDelete: () => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <Link
        href={`/admin/attributes/${attribute.id}`}
        aria-label="ویرایش ویژگی"
        className="flex size-9 items-center justify-center rounded-lg text-gray-400 transition hover:bg-[#edf4e9] hover:text-[#315b3d]"
      >
        <Pencil size={16} />
      </Link>

      <button
        type="button"
        onClick={onToggle}
        className="rounded-lg px-2 py-2 text-xs text-gray-500 hover:bg-[#f6f6f1]"
      >
        {attribute.status === "active" ? "غیرفعال" : "فعال"}
      </button>

      <button
        type="button"
        onClick={onDelete}
        aria-label="حذف ویژگی"
        className="flex size-9 items-center justify-center rounded-lg text-gray-400 transition hover:bg-red-50 hover:text-red-500"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-gray-400">{label}</p>
      <p className="mt-1 font-medium text-gray-700">{value}</p>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center px-5 py-12 text-center">
      <SlidersHorizontal size={32} className="text-gray-300" />
      <p className="mt-3 text-sm font-medium text-gray-600">
        ویژگی‌ای پیدا نشد
      </p>
      <p className="mt-1 text-xs text-gray-400">
        عبارت جست‌وجو یا فیلترها را تغییر بده.
      </p>
    </div>
  );
}
