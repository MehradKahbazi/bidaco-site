"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  createAdminMenuItem,
  deleteAdminMenuItem,
  getAdminMenuItem,
  getAdminMenus,
  getPublicMenu,
  reorderAdminMenuItems,
  updateAdminMenuItem,
} from "../api/menus.api";

import { menuKeys } from "../api/menus.api";

import type {
  CreateMenuItemPayload,
  MenuLocation,
  ReorderMenuItemsPayload,
  UpdateMenuItemPayload,
} from "../types/menu.types";

/**
 * Invalidates cached menu queries after a successful mutation.
 *
 * @param queryClient - TanStack Query client instance.
 * @returns A promise that resolves after related queries are invalidated.
 */
async function invalidateMenuQueries(
  queryClient: ReturnType<typeof useQueryClient>,
): Promise<void> {
  await Promise.all([
    queryClient.invalidateQueries({
      queryKey: menuKeys.adminLists(),
    }),
    queryClient.invalidateQueries({
      queryKey: menuKeys.adminDetails(),
    }),
    queryClient.invalidateQueries({
      queryKey: menuKeys.public(),
    }),
  ]);
}

/**
 * Retrieves administrative menu items for a selected location.
 *
 * @param location - Optional header or footer filter.
 * @returns Query state containing the matching menu items.
 */
export function useAdminMenus(location?: MenuLocation) {
  return useQuery({
    queryKey: menuKeys.adminList(location),
    queryFn: () => getAdminMenus(location),
  });
}

/**
 * Retrieves one administrative menu item by its identifier.
 *
 * @param id - Numeric menu item identifier.
 * @returns Query state containing the requested menu item.
 */
export function useAdminMenuItem(id: number | null) {
  return useQuery({
    queryKey: id ? menuKeys.adminDetail(id) : menuKeys.adminDetails(),
    queryFn: () => {
      if (id === null) {
        throw new Error("Menu item identifier is required.");
      }

      return getAdminMenuItem(id);
    },
    enabled: id !== null,
  });
}

/**
 * Creates a menu item and invalidates affected menu queries.
 *
 * @returns Mutation state and the create operation.
 */
export function useCreateAdminMenuItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateMenuItemPayload) =>
      createAdminMenuItem(payload),
    onSuccess: () => invalidateMenuQueries(queryClient),
  });
}

/**
 * Updates an existing menu item and refreshes related menu queries.
 *
 * @returns Mutation state and the update operation.
 */
export function useUpdateAdminMenuItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: number;
      payload: UpdateMenuItemPayload;
    }) => updateAdminMenuItem(id, payload),
    onSuccess: () => invalidateMenuQueries(queryClient),
  });
}

/**
 * Deletes a menu item and refreshes administrative and public menus.
 *
 * @returns Mutation state and the delete operation.
 */
export function useDeleteAdminMenuItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteAdminMenuItem(id),
    onSuccess: () => invalidateMenuQueries(queryClient),
  });
}

/**
 * Persists the new order of sibling menu items.
 *
 * @returns Mutation state and the reorder operation.
 */
export function useReorderAdminMenuItems() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: ReorderMenuItemsPayload) =>
      reorderAdminMenuItems(payload),
    onSuccess: () => invalidateMenuQueries(queryClient),
  });
}

/**
 * Retrieves the active public navigation tree for one location.
 *
 * @param location - Header or footer navigation location.
 * @returns Query state containing the public menu tree.
 */
export function usePublicMenu(location: MenuLocation) {
  return useQuery({
    queryKey: menuKeys.publicLocation(location),
    queryFn: () => getPublicMenu(location),
    staleTime: 5 * 60 * 1000,
  });
}
