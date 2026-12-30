"use client";

import { useMemo, useState } from "react";

import {
  useAdminMenus,
  useCreateAdminMenuItem,
  useDeleteAdminMenuItem,
  useReorderAdminMenuItems,
  useUpdateAdminMenuItem,
} from "./use-admin-menus";

import type {
  AdminMenuApiItem,
  CreateMenuItemPayload,
  MenuItemType,
  MenuLocation,
} from "../types/menu.types";

/**
 * Represents the editable fields of a menu item.
 */
export type MenuFormValues = {
  title: string;
  url: string;
  type: MenuItemType;
  parentId: string;
  openInNewTab: boolean;
  isActive: boolean;
};

/**
 * Represents the initial state of the menu editor.
 */
const EMPTY_FORM: MenuFormValues = {
  title: "",
  url: "",
  type: "internal",
  parentId: "",
  openInNewTab: false,
  isActive: true,
};

/**
 * Manages menu administration state, validation, and API mutations.
 *
 * @returns Menu data, editor state, loading states, and menu actions.
 */
export function useMenuManager() {
  const [activeLocation, setActiveLocation] = useState<MenuLocation>("header");

  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItemId, setEditingItemId] = useState<number | null>(null);
  const [form, setForm] = useState<MenuFormValues>(EMPTY_FORM);
  const [error, setError] = useState("");

  const menuQuery = useAdminMenus(activeLocation);
  const createMutation = useCreateAdminMenuItem();
  const updateMutation = useUpdateAdminMenuItem();
  const deleteMutation = useDeleteAdminMenuItem();
  const reorderMutation = useReorderAdminMenuItems();

  const items = menuQuery.data ?? [];

  /**
   * Returns root menu items matching the current search query.
   *
   * Matching a submenu also keeps its parent visible.
   */
  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();

    return items
      .filter((item) => item.parentId === null)
      .filter((item) => {
        if (!query) return true;

        const children = items.filter((child) => child.parentId === item.id);

        return (
          item.title.toLowerCase().includes(query) ||
          item.url.toLowerCase().includes(query) ||
          children.some(
            (child) =>
              child.title.toLowerCase().includes(query) ||
              child.url.toLowerCase().includes(query),
          )
        );
      })
      .sort((a, b) => a.sortOrder - b.sortOrder);
  }, [items, search]);

  const activeCount = items.filter((item) => item.isActive).length;
  const inactiveCount = items.length - activeCount;

  /**
   * Opens the editor with an empty form for a new menu item.
   *
   * @param parentId Optional numeric parent identifier as a string.
   */
  function openCreateModal(parentId = "") {
    setEditingItemId(null);
    setForm({
      ...EMPTY_FORM,
      parentId,
    });
    setError("");
    setIsModalOpen(true);
  }

  /**
   * Opens the editor with the selected item's current values.
   *
   * @param item Menu item to edit.
   */
  function openEditModal(item: AdminMenuApiItem) {
    setEditingItemId(item.id);

    setForm({
      title: item.title,
      url: item.url,
      type: item.type,
      parentId: item.parentId?.toString() ?? "",
      openInNewTab: item.openInNewTab,
      isActive: item.isActive,
    });

    setError("");
    setIsModalOpen(true);
  }

  /**
   * Resets the editor and closes the modal.
   */
  function closeModal() {
    setIsModalOpen(false);
    setEditingItemId(null);
    setForm(EMPTY_FORM);
    setError("");
  }

  /**
   * Validates the editor values before sending them to the API.
   *
   * @returns A validation message, or null when the form is valid.
   */
  function validateForm(): string | null {
    const title = form.title.trim();
    const url = form.url.trim();
    const parentId = form.parentId ? Number(form.parentId) : null;

    if (!title || !url) {
      return "عنوان و آدرس لینک الزامی هستند.";
    }

    if (form.type === "external" && !/^https?:\/\/.+/i.test(url)) {
      return "آدرس لینک خارجی باید با http:// یا https:// شروع شود.";
    }

    if (
      form.type === "internal" &&
      (!url.startsWith("/") || url.startsWith("//"))
    ) {
      return "آدرس لینک داخلی باید با / شروع شود.";
    }

    if (editingItemId !== null && parentId === editingItemId) {
      return "یک آیتم نمی‌تواند زیرمجموعه خودش باشد.";
    }

    if (parentId !== null) {
      const parent = items.find((item) => item.id === parentId);

      if (!parent || parent.parentId !== null) {
        return "فقط آیتم‌های اصلی می‌توانند والد باشند.";
      }
    }

    const duplicate = items.some(
      (item) =>
        item.id !== editingItemId &&
        item.title.trim().toLowerCase() === title.toLowerCase() &&
        item.parentId === parentId,
    );

    if (duplicate) {
      return "آیتمی با این عنوان در این سطح وجود دارد.";
    }

    return null;
  }

  /**
   * Builds an API payload from the current editor values.
   *
   * @returns Validated menu creation or update data.
   */
  function buildPayload(): CreateMenuItemPayload {
    const parentId = form.parentId ? Number(form.parentId) : null;

    return {
      title: form.title.trim(),
      url: form.url.trim(),
      type: form.type,
      location: activeLocation,
      parentId,
      openInNewTab: form.type === "external" ? form.openInNewTab : false,
      isActive: form.isActive,
    };
  }

  /**
   * Creates or updates a menu item through the backend.
   */
  async function handleSave() {
    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    setError("");

    try {
      const payload = buildPayload();

      if (editingItemId !== null) {
        await updateMutation.mutateAsync({
          id: editingItemId,
          payload,
        });
      } else {
        const parentId = payload.parentId ?? null;

        const nextSortOrder =
          Math.max(
            0,
            ...items
              .filter((item) => item.parentId === parentId)
              .map((item) => item.sortOrder),
          ) + 1;

        await createMutation.mutateAsync({
          ...payload,
          sortOrder: nextSortOrder,
        });
      }

      closeModal();
    } catch {
      setError("ذخیره آیتم منو انجام نشد. لطفاً دوباره تلاش کنید.");
    }
  }

  /**
   * Deletes a menu item after confirming the operation.
   *
   * @param id Numeric menu item identifier.
   */
  async function handleDelete(id: number) {
    const hasChildren = items.some((item) => item.parentId === id);

    const confirmed = window.confirm(
      hasChildren
        ? "این آیتم دارای زیرمنو است. با حذف آن، زیرمنوها نیز حذف می‌شوند. ادامه می‌دهید؟"
        : "از حذف این آیتم اطمینان دارید؟",
    );

    if (!confirmed) return;

    try {
      await deleteMutation.mutateAsync(id);
    } catch {
      window.alert("حذف آیتم منو انجام نشد. لطفاً دوباره تلاش کنید.");
    }
  }

  /**
   * Toggles the storefront visibility of a menu item.
   *
   * @param item Menu item whose active state should change.
   */
  async function toggleStatus(item: AdminMenuApiItem) {
    try {
      await updateMutation.mutateAsync({
        id: item.id,
        payload: {
          isActive: !item.isActive,
        },
      });
    } catch {
      window.alert("تغییر وضعیت آیتم انجام نشد.");
    }
  }

  /**
   * Moves a menu item within its sibling group.
   *
   * @param id Numeric menu item identifier.
   * @param direction Movement direction: -1 for up and 1 for down.
   */
  async function moveItem(id: number, direction: -1 | 1) {
    const target = items.find((item) => item.id === id);

    if (!target) return;

    const siblings = items
      .filter((item) => item.parentId === target.parentId)
      .sort((a, b) => a.sortOrder - b.sortOrder);

    const currentIndex = siblings.findIndex((item) => item.id === id);
    const nextIndex = currentIndex + direction;

    if (nextIndex < 0 || nextIndex >= siblings.length) {
      return;
    }

    const reorderedItems = [...siblings];
    const [movedItem] = reorderedItems.splice(currentIndex, 1);

    reorderedItems.splice(nextIndex, 0, movedItem);

    try {
      await reorderMutation.mutateAsync({
        location: activeLocation,
        parentId: target.parentId,
        items: reorderedItems.map((item, index) => ({
          id: item.id,
          sortOrder: index + 1,
        })),
      });
    } catch {
      window.alert("تغییر ترتیب آیتم‌ها انجام نشد.");
    }
  }

  /**
   * Returns the sorted direct children of a menu item.
   *
   * @param parentId Numeric parent identifier.
   * @returns Direct submenu entries.
   */
  function getChildren(parentId: number): AdminMenuApiItem[] {
    return items
      .filter((item) => item.parentId === parentId)
      .sort((a, b) => a.sortOrder - b.sortOrder);
  }

  /**
   * Determines whether an item can move in the requested direction.
   *
   * @param item Menu item to inspect.
   * @param direction Movement direction.
   * @returns Whether a sibling exists in the requested direction.
   */
  function canMove(item: AdminMenuApiItem, direction: -1 | 1): boolean {
    const siblings = items
      .filter((candidate) => candidate.parentId === item.parentId)
      .sort((a, b) => a.sortOrder - b.sortOrder);

    const index = siblings.findIndex((candidate) => candidate.id === item.id);

    return direction === -1
      ? index > 0
      : index >= 0 && index < siblings.length - 1;
  }

  return {
    activeLocation,
    setActiveLocation,
    search,
    setSearch,
    isModalOpen,
    editingItemId,
    form,
    setForm,
    error,
    items,
    filteredItems,
    activeCount,
    inactiveCount,
    isLoading: menuQuery.isLoading,
    isError: menuQuery.isError,
    isSaving: createMutation.isPending || updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
    isReordering: reorderMutation.isPending,
    openCreateModal,
    openEditModal,
    closeModal,
    handleSave,
    handleDelete,
    toggleStatus,
    moveItem,
    getChildren,
    canMove,
  };
}
