"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Plus, X } from "lucide-react";

import { mockAdminAttributes } from "../data/attributes.mock";
import type { MockAdminAttribute } from "../types/attribute.mock.types";

import AttributeStats from "./attributes-table/AttributeStats";
import AttributeFilters from "./attributes-table/AttributeFilters";
import AttributesDesktopTable from "./attributes-table/AttributesDesktopTable";
import AttributesMobileList from "./attributes-table/AttributesMobileList";
import AttributeDeleteDialog from "./attributes-table/AttributeDeleteDialog";

import type {
  AttributeStatusFilter,
  AttributeTypeFilter,
} from "./attributes-table/attributes-table.types";

/**
 * Renders the administrative attributes page.
 *
 * Manages the mock attributes collection, search filters, status changes,
 * deletion confirmation, and feedback messages.
 *
 * Presentation is delegated to smaller components.
 *
 * @returns The complete attributes management page.
 */
export default function AttributesTable() {
  const [attributes, setAttributes] = useState(mockAdminAttributes);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<AttributeTypeFilter>("all");
  const [statusFilter, setStatusFilter] =
    useState<AttributeStatusFilter>("all");
  const [attributeToDelete, setAttributeToDelete] =
    useState<MockAdminAttribute | null>(null);
  const [notice, setNotice] = useState("");

  /**
   * Filters attributes using the current search query and selected filters.
   */
  const filteredAttributes = useMemo(() => {
    return attributes.filter((attribute) => {
      const normalizedSearch = search.toLowerCase();

      const searchMatch =
        attribute.name.includes(search) ||
        attribute.slug.toLowerCase().includes(normalizedSearch) ||
        String(attribute.id).toLowerCase().includes(normalizedSearch);

      const typeMatch = typeFilter === "all" || attribute.type === typeFilter;

      const statusMatch =
        statusFilter === "all" || attribute.status === statusFilter;

      return searchMatch && typeMatch && statusMatch;
    });
  }, [attributes, search, typeFilter, statusFilter]);

  /**
   * Calculates the number of currently active attributes.
   */
  const activeCount = attributes.filter(
    (attribute) => attribute.status === "active",
  ).length;

  /**
   * Calculates the number of attributes available in product filters.
   */
  const filterableCount = attributes.filter(
    (attribute) => attribute.isFilterable,
  ).length;

  /**
   * Toggles the active status of an attribute.
   *
   * @param attribute - Attribute whose status should change.
   * @returns Nothing.
   */
  const toggleStatus = (attribute: MockAdminAttribute): void => {
    const nextStatus = attribute.status === "active" ? "inactive" : "active";

    setAttributes((current) =>
      current.map((item) =>
        item.id === attribute.id ? { ...item, status: nextStatus } : item,
      ),
    );

    setNotice(`وضعیت ویژگی «${attribute.name}» تغییر کرد.`);
  };

  /**
   * Removes the currently selected attribute from the mock collection.
   *
   * @returns Nothing.
   */
  const deleteAttribute = (): void => {
    if (!attributeToDelete) return;

    setAttributes((current) =>
      current.filter((item) => item.id !== attributeToDelete.id),
    );

    setNotice(`ویژگی «${attributeToDelete.name}» حذف شد.`);
    setAttributeToDelete(null);
  };

  /**
   * Requests deletion confirmation for an attribute.
   *
   * @param attribute - Attribute selected for deletion.
   * @returns Nothing.
   */
  const requestDelete = (attribute: MockAdminAttribute): void => {
    setAttributeToDelete(attribute);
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

      <AttributeStats
        total={attributes.length}
        active={activeCount}
        filterable={filterableCount}
      />

      <AttributeFilters
        search={search}
        typeFilter={typeFilter}
        statusFilter={statusFilter}
        onSearchChange={setSearch}
        onTypeFilterChange={setTypeFilter}
        onStatusFilterChange={setStatusFilter}
      />

      <AttributesDesktopTable
        attributes={filteredAttributes}
        total={attributes.length}
        onToggle={toggleStatus}
        onDelete={requestDelete}
      />

      <AttributesMobileList
        attributes={filteredAttributes}
        onToggle={toggleStatus}
        onDelete={requestDelete}
      />

      {attributeToDelete && (
        <AttributeDeleteDialog
          attribute={attributeToDelete}
          onCancel={() => setAttributeToDelete(null)}
          onConfirm={deleteAttribute}
        />
      )}
    </div>
  );
}
