"use client";

import { useCallback, useEffect, useState } from "react";

import { clientApi } from "@/lib/api/client";

import type {
  AdminProduct,
  AdminProductStatus,
  AdminProductsApiResponse,
  AdminProductsPageData,
} from "../types/product.types";

/**
 * Number of products requested from the backend for each listing page.
 *
 * This value respects the backend AdminProductsQueryDto maximum limit.
 */
const PAGE_SIZE = 20;

/**
 * Supported tri-state filter values.
 */
type TriStateFilter = "all" | "true" | "false";

/**
 * Manages product listing data and administrative actions.
 *
 * This hook owns the listing state, backend requests, search and status
 * filters, featured and active-variant filters, pagination, deletion flow,
 * and notification messages.
 *
 * UI components should consume the returned state and handlers without
 * implementing product-management business logic themselves.
 *
 * @returns Product listing state, derived values, and action handlers.
 */
export default function useAdminProducts() {
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");

  const [status, setStatus] = useState<"all" | AdminProductStatus>("all");
  const [featured, setFeatured] = useState<TriStateFilter>("all");
  const [hasActiveVariant, setHasActiveVariant] =
    useState<TriStateFilter>("all");

  const [page, setPage] = useState(1);

  const [pagination, setPagination] = useState({
    page: 1,
    limit: PAGE_SIZE,
    total: 0,
    totalPages: 0,
  });

  const [isLoading, setIsLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const [productToDelete, setProductToDelete] = useState<AdminProduct | null>(
    null,
  );

  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  /**
   * Loads one page of products using the backend search and status filters.
   *
   * @returns Nothing.
   */
  const loadProducts = useCallback(async () => {
    setIsLoading(true);
    setError("");

    const query = new URLSearchParams({
      page: String(page),
      limit: String(PAGE_SIZE),
    });

    if (search) {
      query.set("search", search);
    }

    if (status !== "all") {
      query.set("status", status);
    }

    if (featured !== "all") {
      query.set("featured", featured);
    }

    if (hasActiveVariant !== "all") {
      query.set("hasActiveVariant", hasActiveVariant);
    }

    try {
      const response = await clientApi<
        AdminProductsApiResponse<AdminProductsPageData>
      >(`/admin/products?${query.toString()}`);

      const result = response.data;

      setProducts(result.items ?? []);
      setPagination(result.meta);
    } catch (requestError) {
      setProducts([]);
      setError(
        requestError instanceof Error
          ? requestError.message
          : "دریافت فهرست محصولات با خطا مواجه شد",
      );
    } finally {
      setIsLoading(false);
    }
  }, [page, search, status, featured, hasActiveVariant]);

  /**
   * Refreshes the listing whenever its query dependencies change.
   *
   * The timeout avoids sending a request for every individual keystroke.
   */
  useEffect(() => {
    const timeout = window.setTimeout(() => {
      void loadProducts();
    }, 250);

    return () => {
      window.clearTimeout(timeout);
    };
  }, [loadProducts]);

  /**
   * Updates the unsubmitted search input.
   *
   * @param value - Current search input value.
   */
  const updateSearchInput = useCallback((value: string) => {
    setSearchInput(value);
  }, []);

  /**
   * Applies the search input and returns the listing to its first page.
   */
  const submitSearch = useCallback(() => {
    setPage(1);
    setSearch(searchInput.trim());
  }, [searchInput]);

  /**
   * Changes the backend status filter and resets pagination.
   *
   * @param value - Selected backend publication state or all.
   */
  const changeStatus = useCallback((value: string) => {
    setPage(1);
    setStatus(value as "all" | AdminProductStatus);
  }, []);

  /**
   * Changes the featured-product filter and resets pagination.
   *
   * @param value - Whether to include all, featured, or non-featured products.
   */
  const changeFeatured = useCallback((value: string) => {
    setPage(1);
    setFeatured(value as TriStateFilter);
  }, []);

  /**
   * Changes the active-variant filter and resets pagination.
   *
   * @param value - Whether to include all products, products with active
   * variants, or products without active variants.
   */
  const changeHasActiveVariant = useCallback((value: string) => {
    setPage(1);
    setHasActiveVariant(value as TriStateFilter);
  }, []);

  /**
   * Clears all active listing filters.
   */
  const resetFilters = useCallback(() => {
    setSearchInput("");
    setSearch("");
    setStatus("all");
    setFeatured("all");
    setHasActiveVariant("all");
    setPage(1);
  }, []);

  /**
   * Opens the deletion confirmation for a product.
   *
   * @param product - Product selected for deletion.
   */
  const requestDelete = useCallback((product: AdminProduct) => {
    setProductToDelete(product);
  }, []);

  /**
   * Closes the deletion confirmation without deleting the product.
   */
  const closeDelete = useCallback(() => {
    if (!isDeleting) {
      setProductToDelete(null);
    }
  }, [isDeleting]);

  /**
   * Sends a soft-delete request for the selected product.
   *
   * The listing is reloaded only after the backend confirms the operation.
   * A failed request leaves the current listing unchanged.
   */
  const confirmDelete = useCallback(async () => {
    if (!productToDelete || isDeleting) {
      return;
    }

    setIsDeleting(true);
    setError("");

    try {
      await clientApi<AdminProductsApiResponse<{ id: number; deleted: true }>>(
        `/admin/products/${productToDelete.id}`,
        {
          method: "DELETE",
        },
      );

      const deletedProduct = productToDelete;

      setProductToDelete(null);
      setNotice(`محصول «${deletedProduct.name}» با موفقیت حذف شد.`);

      await loadProducts();
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "حذف محصول با خطا مواجه شد",
      );
    } finally {
      setIsDeleting(false);
    }
  }, [productToDelete, isDeleting, loadProducts]);

  /**
   * Moves the listing to the previous page when available.
   */
  const goToPreviousPage = useCallback(() => {
    setPage((current) => Math.max(1, current - 1));
  }, []);

  /**
   * Moves the listing to the next available page.
   */
  const goToNextPage = useCallback(() => {
    setPage((current) => Math.min(pagination.totalPages, current + 1));
  }, [pagination.totalPages]);

  /**
   * Dismisses the success notification.
   */
  const dismissNotice = useCallback(() => {
    setNotice("");
  }, []);

  /**
   * Dismisses the error notification.
   */
  const dismissError = useCallback(() => {
    setError("");
  }, []);

  /**
   * Returns the listing's current-page status statistics.
   */
  const statistics = {
    active: products.filter((product) => product.status === "ACTIVE").length,
    draft: products.filter((product) => product.status === "DRAFT").length,
    inactive: products.filter((product) => product.status === "INACTIVE")
      .length,
  };

  const hasFilters =
    Boolean(search) ||
    status !== "all" ||
    featured !== "all" ||
    hasActiveVariant !== "all";

  return {
    products,
    searchInput,
    search,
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
    canGoPrevious: page > 1,
    canGoNext: pagination.totalPages > page,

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
  };
}
