"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Plus, X, RefreshCw } from "lucide-react";

import {
  deleteAdminAttribute,
  getAdminAttributes,
  updateAdminAttribute,
} from "../api/attributes.api";

import type { AdminAttribute, AttributeType } from "../types/attribute.types";

import type {
  MockAdminAttribute,
  MockAttributeType,
} from "../types/attribute.mock.types";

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
 * Maps backend attribute types to the existing table presentation types.
 */
const ATTRIBUTE_TYPE_MAP: Record<AttributeType, MockAttributeType> = {
  TEXT: "text",
  NUMBER: "number",
  BOOLEAN: "boolean",
  COLOR: "color",
  SELECT: "select",
  MULTI_SELECT: "multiselect",
};

/**
 * Converts an API attribute into the current table presentation model.
 *
 * @param attribute - Attribute returned by the backend.
 * @returns Attribute formatted for the existing table components.
 */
function mapAttributeToTableItem(
  attribute: AdminAttribute,
): MockAdminAttribute {
  return {
    id: String(attribute.id),
    name: attribute.name,
    slug: attribute.slug,
    type: ATTRIBUTE_TYPE_MAP[attribute.type],
    values: attribute.values.map((value) => value.value),
    isFilterable: attribute.filterable,
    isRequired: false,
    status: attribute.active ? "active" : "inactive",
    createdAt: new Date(attribute.createdAt).toLocaleDateString("fa-IR"),
  };
}

/**
 * Renders the administrative attributes page.
 *
 * Retrieves attributes from the backend and manages table filters,
 * loading state, status updates, deletion, and request errors.
 *
 * @returns The complete attributes management page.
 */
export default function AttributesTable() {
  const [attributes, setAttributes] = useState<MockAdminAttribute[]>([]);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<AttributeTypeFilter>("all");
  const [statusFilter, setStatusFilter] =
    useState<AttributeStatusFilter>("all");

  const [attributeToDelete, setAttributeToDelete] =
    useState<MockAdminAttribute | null>(null);

  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  /**
   * Tracks attribute IDs currently being updated.
   *
   * A ref prevents duplicate requests before React completes a re-render.
   */
  const updatingAttributeIdsRef = useRef<Set<string>>(new Set());

  /**
   * Retrieves the latest attributes from the backend.
   *
   * @param showLoading - Whether to display the loading state.
   * @returns A promise that resolves when the request finishes.
   */
  const loadAttributes = useCallback(
    async (showLoading = true): Promise<void> => {
      if (showLoading) {
        setIsLoading(true);
      }

      setError("");

      try {
        const response = await getAdminAttributes();
        setAttributes(response.map(mapAttributeToTableItem));
      } catch (requestError) {
        setError(
          requestError instanceof Error
            ? requestError.message
            : "دریافت فهرست ویژگی‌ها با خطا مواجه شد.",
        );
      } finally {
        if (showLoading) {
          setIsLoading(false);
        }
      }
    },
    [],
  );

  /**
   * Loads attributes when the component mounts.
   */
  useEffect(() => {
    let isActive = true;

    const fetchAttributes = async () => {
      try {
        const response = await getAdminAttributes();

        if (isActive) {
          setAttributes(response.map(mapAttributeToTableItem));
        }
      } catch (requestError) {
        if (isActive) {
          setError(
            requestError instanceof Error
              ? requestError.message
              : "دریافت فهرست ویژگی‌ها با خطا مواجه شد.",
          );
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    void fetchAttributes();

    return () => {
      isActive = false;
    };
  }, []);

  /**
   * Filters attributes using the current search query and selected filters.
   */
  const filteredAttributes = useMemo(() => {
    return attributes.filter((attribute) => {
      const normalizedSearch = search.toLowerCase();

      const searchMatch =
        attribute.name.includes(search) ||
        attribute.slug.toLowerCase().includes(normalizedSearch) ||
        attribute.id.toLowerCase().includes(normalizedSearch);

      const typeMatch = typeFilter === "all" || attribute.type === typeFilter;

      const statusMatch =
        statusFilter === "all" || attribute.status === statusFilter;

      return searchMatch && typeMatch && statusMatch;
    });
  }, [attributes, search, typeFilter, statusFilter]);

  /**
   * Counts active attributes.
   */
  const activeCount = attributes.filter(
    (attribute) => attribute.status === "active",
  ).length;

  /**
   * Counts filterable attributes.
   */
  const filterableCount = attributes.filter(
    (attribute) => attribute.isFilterable,
  ).length;

  /**
   * Updates an attribute's active status through the backend.
   *
   * The table is updated only after the API confirms success.
   * If the request fails, the previous status remains unchanged.
   *
   * @param attribute - Attribute whose status should change.
   * @returns Promise resolved after the update request finishes.
   */
  const toggleStatus = async (attribute: MockAdminAttribute): Promise<void> => {
    const attributeId = Number(attribute.id);

    if (!Number.isInteger(attributeId) || attributeId <= 0) {
      setError("شناسه ویژگی معتبر نیست.");
      return;
    }

    if (updatingAttributeIdsRef.current.has(attribute.id)) {
      return;
    }

    const nextActive = attribute.status !== "active";

    updatingAttributeIdsRef.current.add(attribute.id);

    setError("");
    setNotice("");

    try {
      await updateAdminAttribute(attributeId, {
        active: nextActive,
      });

      setAttributes((current) =>
        current.map((item) =>
          item.id === attribute.id
            ? {
                ...item,
                status: nextActive ? "active" : "inactive",
              }
            : item,
        ),
      );

      setNotice(
        `ویژگی «${attribute.name}» با موفقیت ${
          nextActive ? "فعال" : "غیرفعال"
        } شد.`,
      );
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "تغییر وضعیت ویژگی با خطا مواجه شد.",
      );
    } finally {
      updatingAttributeIdsRef.current.delete(attribute.id);
    }
  };

  /**
   * Deletes the selected attribute through the backend.
   *
   * The attribute is removed from the table only after the API confirms
   * successful deletion.
   *
   * @returns Promise resolved after the deletion request finishes.
   */
  const deleteAttribute = async (): Promise<void> => {
    if (!attributeToDelete) return;

    const attributeId = Number(attributeToDelete.id);

    if (!Number.isInteger(attributeId) || attributeId <= 0) {
      setError("شناسه ویژگی معتبر نیست.");
      return;
    }

    setError("");
    setNotice("");

    try {
      await deleteAdminAttribute(attributeId);

      setAttributes((current) =>
        current.filter((item) => item.id !== attributeToDelete.id),
      );

      setNotice(`ویژگی «${attributeToDelete.name}» با موفقیت حذف شد.`);
      setAttributeToDelete(null);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "حذف ویژگی با خطا مواجه شد.",
      );
    }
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

      {error && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <span>{error}</span>

          <button
            type="button"
            onClick={() => void loadAttributes()}
            className="inline-flex items-center gap-2 rounded-lg px-3 py-2 font-medium hover:bg-red-100"
          >
            <RefreshCw size={15} />
            تلاش مجدد
          </button>
        </div>
      )}

      {isLoading ? (
        <div className="rounded-2xl border border-[#eae9e3] bg-white px-5 py-16 text-center text-sm text-gray-500">
          در حال دریافت ویژگی‌ها...
        </div>
      ) : (
        <>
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
        </>
      )}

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
