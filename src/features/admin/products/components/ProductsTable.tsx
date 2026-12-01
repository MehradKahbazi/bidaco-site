"use client";

import useAdminProducts from "../hooks/useAdminProducts";

import ProductsPageHeader from "./ProductsPageHeader";
import ProductsNotifications from "./ProductsNotifications";
import ProductsStats from "./ProductsStats";
import ProductsFilters from "./ProductsFilters";
import ProductsList from "./ProductsList";
import ProductsPagination from "./ProductsPagination";
import ProductDeleteModal from "./ProductDeleteModal";

/**
 * Admin products page composition.
 *
 * Product data, filters, pagination, and deletion logic are handled
 * by the useAdminProducts hook.
 *
 * @returns Complete admin products listing.
 */
export default function ProductsTable() {
  const {
    products,
    searchInput,
    status,
    featured,
    hasActiveVariant,
    page,
    pagination,
    isLoading,
    isDeleting,
    productToDelete,
    error,
    notice,
    statistics,
    hasFilters,
    updateSearchInput,
    submitSearch,
    changeStatus,
    changeFeatured,
    changeHasActiveVariant,
    resetFilters,
    loadProducts,
    requestDelete,
    closeDelete,
    confirmDelete,
    goToPreviousPage,
    goToNextPage,
    dismissNotice,
    dismissError,
  } = useAdminProducts();

  return (
    <div className="space-y-6">
      <ProductsPageHeader />

      <ProductsNotifications
        notice={notice}
        error={error}
        onDismissNotice={dismissNotice}
        onDismissError={dismissError}
      />

      <ProductsStats
        total={pagination.total}
        active={statistics.active}
        draft={statistics.draft}
        inactive={statistics.inactive}
      />

      <ProductsFilters
        searchInput={searchInput}
        status={status}
        featured={featured}
        hasActiveVariant={hasActiveVariant}
        total={pagination.total}
        hasFilters={hasFilters}
        onSearchInputChange={updateSearchInput}
        onSearch={submitSearch}
        onStatusChange={changeStatus}
        onFeaturedChange={changeFeatured}
        onHasActiveVariantChange={changeHasActiveVariant}
        onReset={resetFilters}
      />

      <ProductsList
        products={products}
        isLoading={isLoading}
        error={error}
        hasFilters={hasFilters}
        onRetry={loadProducts}
        onDelete={requestDelete}
      />

      <ProductsPagination
        page={page}
        totalPages={pagination.totalPages}
        isLoading={isLoading}
        onPrevious={goToPreviousPage}
        onNext={goToNextPage}
      />

      <ProductDeleteModal
        product={productToDelete}
        isDeleting={isDeleting}
        onClose={closeDelete}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
