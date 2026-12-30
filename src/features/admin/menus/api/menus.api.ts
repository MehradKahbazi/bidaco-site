import { clientApi } from "@/lib/api/client";

import type {
  CreateMenuItemPayload,
  DeleteMenuItemResponse,
  MenuApiEnvelope,
  MenuLocation,
  AdminMenuApiItem,
  PublicMenuItem,
  ReorderMenuItemsPayload,
  UpdateMenuItemPayload,
} from "../types/menu.types";

/**
 * Query keys used by administrative and public menu requests.
 */
export const menuKeys = {
  all: ["menus"] as const,

  admin: () => [...menuKeys.all, "admin"] as const,

  adminLists: () => [...menuKeys.admin(), "list"] as const,

  adminList: (location?: MenuLocation) =>
    [...menuKeys.adminLists(), location ?? "all"] as const,

  adminDetails: () => [...menuKeys.admin(), "detail"] as const,

  adminDetail: (id: number) => [...menuKeys.adminDetails(), id] as const,

  public: () => [...menuKeys.all, "public"] as const,

  publicLocation: (location: MenuLocation) =>
    [...menuKeys.public(), location] as const,
};

/**
 * Retrieves administrative menu items.
 *
 * @param location Optional navigation location filter.
 * @returns All matching menu items, including inactive entries.
 */
export async function getAdminMenus(
  location?: MenuLocation,
): Promise<AdminMenuApiItem[]> {
  const params = new URLSearchParams();

  if (location) {
    params.set("location", location);
  }

  const query = params.toString();

  const response = await clientApi<MenuApiEnvelope<AdminMenuApiItem[]>>(
    `/admin/menus${query ? `?${query}` : ""}`,
  );

  return response.data;
}

/**
 * Retrieves one administrative menu item.
 *
 * @param id Menu item identifier.
 * @returns The requested menu item.
 */
export async function getAdminMenuItem(id: number): Promise<AdminMenuApiItem> {
  const response = await clientApi<MenuApiEnvelope<AdminMenuApiItem>>(
    `/admin/menus/${id}`,
  );

  return response.data;
}

/**
 * Creates a new menu item.
 *
 * @param payload Menu item creation data.
 * @returns The newly created menu item.
 */
export async function createAdminMenuItem(
  payload: CreateMenuItemPayload,
): Promise<AdminMenuApiItem> {
  const response = await clientApi<MenuApiEnvelope<AdminMenuApiItem>>(
    "/admin/menus",
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
  );

  return response.data;
}

/**
 * Updates an existing menu item.
 *
 * @param id Menu item identifier.
 * @param payload Fields to update.
 * @returns The updated menu item.
 */
export async function updateAdminMenuItem(
  id: number,
  payload: UpdateMenuItemPayload,
): Promise<AdminMenuApiItem> {
  const response = await clientApi<MenuApiEnvelope<AdminMenuApiItem>>(
    `/admin/menus/${id}`,
    {
      method: "PATCH",
      body: JSON.stringify(payload),
    },
  );

  return response.data;
}

/**
 * Deletes a menu item and its direct submenu entries.
 *
 * @param id Menu item identifier.
 * @returns Deletion confirmation.
 */
export async function deleteAdminMenuItem(
  id: number,
): Promise<DeleteMenuItemResponse> {
  const response = await clientApi<MenuApiEnvelope<DeleteMenuItemResponse>>(
    `/admin/menus/${id}`,
    {
      method: "DELETE",
    },
  );

  return response.data;
}

/**
 * Updates the display positions of sibling menu items.
 *
 * @param payload Location, parent, and new item positions.
 * @returns Updated menu items.
 */
export async function reorderAdminMenuItems(
  payload: ReorderMenuItemsPayload,
): Promise<AdminMenuApiItem[]> {
  const response = await clientApi<MenuApiEnvelope<AdminMenuApiItem[]>>(
    "/admin/menus/reorder",
    {
      method: "PATCH",
      body: JSON.stringify(payload),
    },
  );

  return response.data;
}

/**
 * Retrieves the active public navigation tree.
 *
 * @param location Header or footer navigation location.
 * @returns Active root items and their active direct children.
 */
export async function getPublicMenu(
  location: MenuLocation,
): Promise<PublicMenuItem[]> {
  const response = await clientApi<MenuApiEnvelope<PublicMenuItem[]>>(
    `/menus/${location}`,
  );

  return response.data;
}
