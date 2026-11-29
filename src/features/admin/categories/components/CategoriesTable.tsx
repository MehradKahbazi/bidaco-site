"use client";

import useAdminCategories from "../hooks/useAdminCategories";

import CategoryDeleteDialog from "./CategoryDeleteDialog";
import CategoryDesktopTable from "./CategoryDesktopTable";
import CategoryFilters from "./CategoryFilters";
import CategoryHeader from "./CategoryHeader";
import CategoryMobileList from "./CategoryMobileList";
import CategoryNotice from "./CategoryNotice";
import CategoryStats from "./CategoryStats";

/**
 * Main admin categories page.
 *
 * Coordinates category data, filters, statistics and CRUD actions.
 * Data fetching and business logic are delegated to useAdminCategories.
 */
export default function CategoriesTable() {
  const {
    categories,
    filteredCategories,
    searchInput,
    status,
    isLoading,
    isUpdating,
    isDeleting,
    categoryToDelete,
    error,
    notice,
    statistics,
    hasFilters,
    updateSearchInput,
    changeStatus,
    loadCategories,
    toggleStatus,
    requestDelete,
    closeDelete,
    confirmDelete,
    dismissNotice,
    dismissError,
    resetFilters,
  } = useAdminCategories();

  /**
   * Toggles a category's active status.
   */
  const handleToggle = (category: (typeof categories)[number]) => {
    void toggleStatus(category);
  };

  /**
   * Opens the delete confirmation dialog.
   */
  const handleDelete = (category: (typeof categories)[number]) => {
    requestDelete(category);
  };

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <CategoryHeader />

      {/* Success message */}
      {notice && (
        <CategoryNotice
          type="success"
          message={notice}
          onDismiss={dismissNotice}
        />
      )}

      {/* Error message */}
      {error && (
        <div className="flex items-center justify-between gap-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <span>{error}</span>

          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={() => void loadCategories()}
              className="font-medium underline underline-offset-4"
            >
              تلاش مجدد
            </button>

            <button
              type="button"
              onClick={dismissError}
              aria-label="بستن پیام خطا"
              className="text-lg leading-none"
            >
              ×
            </button>
          </div>
        </div>
      )}

      {/* Category statistics */}
      <CategoryStats
        total={statistics.total}
        active={statistics.active}
        inactive={statistics.inactive}
      />

      {/* Search and status filters */}
      <CategoryFilters
        search={searchInput}
        status={status}
        onSearchChange={updateSearchInput}
        onStatusChange={changeStatus}
      />

      {/* Desktop table */}
      <CategoryDesktopTable
        categories={filteredCategories}
        allCategories={categories}
        isLoading={isLoading}
        isUpdating={isUpdating || isDeleting}
        onToggle={handleToggle}
        onDelete={handleDelete}
      />

      {/* Mobile cards */}
      <CategoryMobileList
        categories={filteredCategories}
        isLoading={isLoading}
        isUpdating={isUpdating || isDeleting}
        onToggle={handleToggle}
        onDelete={handleDelete}
      />

      {/* Delete confirmation */}
      <CategoryDeleteDialog
        category={categoryToDelete}
        isDeleting={isDeleting}
        onClose={closeDelete}
        onConfirm={() => void confirmDelete()}
      />
    </div>
  );
}
