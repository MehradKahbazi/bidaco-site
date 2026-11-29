"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import {
  deleteAdminCategory,
  getAdminCategories,
  updateAdminCategory,
} from "../api/categories.api";

import type { AdminCategoryApi } from "../types/category.types";

/**
 * Manages category listing data and administrative actions.
 *
 * @remarks
 * This hook owns category loading, local search and status filtering,
 * activation changes, deletion, and notification messages.
 *
 * @returns Category listing state and action handlers.
 */
export default function useAdminCategories() {
  const [categories, setCategories] = useState<AdminCategoryApi[]>([]);
  const [searchInput, setSearchInput] = useState("");
  const [status, setStatus] = useState<"all" | "active" | "inactive">("all");

  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const [categoryToDelete, setCategoryToDelete] =
    useState<AdminCategoryApi | null>(null);

  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  /**
   * Loads all categories from the administration API.
   */
  const loadCategories = useCallback(async () => {
    setIsLoading(true);
    setError("");

    try {
      const result = await getAdminCategories();
      setCategories(result);
    } catch (requestError) {
      setCategories([]);
      setError(
        requestError instanceof Error
          ? requestError.message
          : "دریافت فهرست دسته‌بندی‌ها با خطا مواجه شد",
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Loads categories when the listing is mounted.
   *
   * State updates happen after the asynchronous request resolves,
   * avoiding synchronous state updates inside the effect.
   */
  useEffect(() => {
    let isMounted = true;

    getAdminCategories()
      .then((result) => {
        if (isMounted) {
          setCategories(result);
        }
      })
      .catch((requestError) => {
        if (isMounted) {
          setCategories([]);
          setError(
            requestError instanceof Error
              ? requestError.message
              : "دریافت فهرست دسته‌بندی‌ها با خطا مواجه شد",
          );
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);
  /**
   * Filters categories by name, slug, identifier, and active status.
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
   * Changes a category's active status through the API.
   *
   * @param category - Category whose status should change.
   */
  const toggleStatus = useCallback(
    async (category: AdminCategoryApi) => {
      if (isUpdating) return;

      setIsUpdating(true);
      setError("");

      try {
        const updatedCategory = await updateAdminCategory(category.id, {
          active: !category.active,
        });

        setCategories((current) =>
          current.map((item) =>
            item.id === category.id ? updatedCategory : item,
          ),
        );

        setNotice(`وضعیت دسته‌بندی «${category.name}» با موفقیت تغییر کرد.`);
      } catch (requestError) {
        setError(
          requestError instanceof Error
            ? requestError.message
            : "تغییر وضعیت دسته‌بندی با خطا مواجه شد",
        );
      } finally {
        setIsUpdating(false);
      }
    },
    [isUpdating],
  );

  /**
   * Opens the deletion confirmation for a category.
   *
   * @param category - Category selected for deletion.
   */
  const requestDelete = useCallback((category: AdminCategoryApi) => {
    setCategoryToDelete(category);
  }, []);

  /**
   * Closes the deletion confirmation.
   */
  const closeDelete = useCallback(() => {
    if (!isDeleting) {
      setCategoryToDelete(null);
    }
  }, [isDeleting]);

  /**
   * Deletes the selected category through the API.
   *
   * The category is removed from the listing only after the API confirms
   * the deletion.
   */
  const confirmDelete = useCallback(async () => {
    if (!categoryToDelete || isDeleting) return;

    setIsDeleting(true);
    setError("");

    try {
      await deleteAdminCategory(categoryToDelete.id);

      setCategories((current) =>
        current.filter((item) => item.id !== categoryToDelete.id),
      );

      setNotice(`دسته‌بندی «${categoryToDelete.name}» با موفقیت حذف شد.`);

      setCategoryToDelete(null);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "حذف دسته‌بندی با خطا مواجه شد",
      );
    } finally {
      setIsDeleting(false);
    }
  }, [categoryToDelete, isDeleting]);

  /**
   * Clears the search and status filters.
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
   * Dismisses the error notification.
   */
  const dismissError = useCallback(() => {
    setError("");
  }, []);

  const statistics = useMemo(
    () => ({
      total: categories.length,
      active: categories.filter((category) => category.active).length,
      inactive: categories.filter((category) => !category.active).length,
    }),
    [categories],
  );

  return {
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

    hasFilters: Boolean(searchInput.trim()) || status !== "all",

    updateSearchInput: setSearchInput,
    changeStatus: (value: string) =>
      setStatus(value as "all" | "active" | "inactive"),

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
