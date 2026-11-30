"use client";

import { useCallback, useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  adminCategoryKeys,
  deleteAdminCategory,
  getAdminCategories,
  updateAdminCategory,
} from "../api/categories.api";

import type { AdminCategoryApi } from "../types/category.types";

type CategoryStatusFilter = "all" | "active" | "inactive";

/**
 * Manages category listing data and administrative actions.
 *
 * Category data is managed through TanStack Query.
 * Mutations update the query cache after successful API requests.
 */
export default function useAdminCategories() {
  const queryClient = useQueryClient();

  const [searchInput, setSearchInput] = useState("");
  const [status, setStatus] = useState<CategoryStatusFilter>("all");

  const [categoryToDelete, setCategoryToDelete] =
    useState<AdminCategoryApi | null>(null);

  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [isQueryErrorDismissed, setIsQueryErrorDismissed] = useState(false);

  /**
   * Retrieves categories and stores them in the query cache.
   */
  const categoriesQuery = useQuery({
    queryKey: adminCategoryKeys.list(),
    queryFn: getAdminCategories,
  });

  const categories = categoriesQuery.data ?? [];

  /**
   * Changes the active status of a category.
   */
  const updateMutation = useMutation({
    mutationFn: ({ category }: { category: AdminCategoryApi }) =>
      updateAdminCategory(category.id, {
        active: !category.active,
      }),

    onSuccess: (updatedCategory, { category }) => {
      queryClient.setQueryData<AdminCategoryApi[]>(
        adminCategoryKeys.list(),
        (current) =>
          current?.map((item) =>
            item.id === category.id
              ? {
                  ...updatedCategory,
                  // The update endpoint may not return this admin-only field.
                  productCount: item.productCount,
                }
              : item,
          ) ?? [],
      );

      setNotice(`وضعیت دسته‌بندی «${category.name}» با موفقیت تغییر کرد.`);
    },
  });

  /**
   * Deletes a category.
   */
  const deleteMutation = useMutation({
    mutationFn: (category: AdminCategoryApi) =>
      deleteAdminCategory(category.id),

    onSuccess: (_result, category) => {
      queryClient.setQueryData<AdminCategoryApi[]>(
        adminCategoryKeys.list(),
        (current) => current?.filter((item) => item.id !== category.id) ?? [],
      );

      setNotice(`دسته‌بندی «${category.name}» با موفقیت حذف شد.`);

      setCategoryToDelete(null);
    },
  });

  /**
   * Filters categories by name, slug, identifier, and status.
   */
  const filteredCategories = useMemo(() => {
    const normalizedSearch = searchInput.trim().toLowerCase();

    return categories.filter((category) => {
      const searchMatch =
        !normalizedSearch ||
        category.name.toLowerCase().includes(normalizedSearch) ||
        category.slug.toLowerCase().includes(normalizedSearch) ||
        String(category.id).includes(normalizedSearch);

      const statusMatch =
        status === "all" ||
        (status === "active" && category.active) ||
        (status === "inactive" && !category.active);

      return searchMatch && statusMatch;
    });
  }, [categories, searchInput, status]);

  /**
   * Reloads categories from the API.
   */
  const loadCategories = useCallback(async () => {
    setError("");
    setIsQueryErrorDismissed(false);

    const result = await categoriesQuery.refetch();

    if (result.error) {
      setError(
        result.error instanceof Error
          ? result.error.message
          : "دریافت فهرست دسته‌بندی‌ها با خطا مواجه شد",
      );
    }
  }, [categoriesQuery.refetch]);

  /**
   * Toggles the active status of a category.
   */
  const toggleStatus = useCallback(
    async (category: AdminCategoryApi) => {
      if (updateMutation.isPending) return;

      setError("");

      try {
        await updateMutation.mutateAsync({ category });
      } catch (requestError) {
        setError(
          requestError instanceof Error
            ? requestError.message
            : "تغییر وضعیت دسته‌بندی با خطا مواجه شد",
        );
      }
    },
    [updateMutation],
  );

  /**
   * Opens the deletion confirmation dialog.
   */
  const requestDelete = useCallback((category: AdminCategoryApi) => {
    setCategoryToDelete(category);
  }, []);

  /**
   * Closes the deletion confirmation dialog.
   */
  const closeDelete = useCallback(() => {
    if (!deleteMutation.isPending) {
      setCategoryToDelete(null);
    }
  }, [deleteMutation.isPending]);

  /**
   * Confirms and executes the selected category deletion.
   */
  const confirmDelete = useCallback(async () => {
    if (!categoryToDelete || deleteMutation.isPending) return;

    setError("");

    try {
      await deleteMutation.mutateAsync(categoryToDelete);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "حذف دسته‌بندی با خطا مواجه شد",
      );
    }
  }, [categoryToDelete, deleteMutation]);

  /**
   * Clears search and status filters.
   */
  const resetFilters = useCallback(() => {
    setSearchInput("");
    setStatus("all");
  }, []);

  /**
   * Dismisses the success notification.
   */
  const dismissNotice = useCallback(() => {
    setNotice("");
  }, []);

  /**
   * Dismisses the current error notification.
   */
  const dismissError = useCallback(() => {
    setError("");
    setIsQueryErrorDismissed(true);
  }, []);

  /**
   * Calculates category statistics.
   */
  const statistics = useMemo(
    () => ({
      total: categories.length,
      active: categories.filter((category) => category.active).length,
      inactive: categories.filter((category) => !category.active).length,
    }),
    [categories],
  );

  const queryError = categoriesQuery.error;

  const displayedError =
    error ||
    (!isQueryErrorDismissed && queryError
      ? queryError instanceof Error
        ? queryError.message
        : "دریافت فهرست دسته‌بندی‌ها با خطا مواجه شد"
      : "");

  return {
    categories,
    filteredCategories,
    searchInput,
    status,

    isLoading: categoriesQuery.isLoading,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,

    categoryToDelete,
    error: displayedError,
    notice,
    statistics,

    hasFilters: Boolean(searchInput.trim()) || status !== "all",

    updateSearchInput: setSearchInput,

    changeStatus: (value: string) => setStatus(value as CategoryStatusFilter),

    resetFilters,
    loadCategories,
    toggleStatus,
    requestDelete,
    closeDelete,
    confirmDelete,
    dismissNotice,
    dismissError,
  };
}
