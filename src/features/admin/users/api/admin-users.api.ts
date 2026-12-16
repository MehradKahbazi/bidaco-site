import { clientApi } from "@/lib/api/client";

import type {
  AdminPermissionCatalog,
  AdminUser,
  AdminUserRole,
  AdminUsersApiResponse,
  AdminUsersResult,
  CreateStaffPayload,
  ReplaceAdminUserPermissionsPayload,
  UpdateAdminUserStatusPayload,
} from "../types/admin-users.types";

/**
 * Query keys used by administrative user management.
 */
export const adminUserKeys = {
  all: ["admin", "users"] as const,
  lists: () => [...adminUserKeys.all, "list"] as const,
  details: () => [...adminUserKeys.all, "detail"] as const,
  detail: (userId: number) => [...adminUserKeys.details(), userId] as const,
  permissions: () => [...adminUserKeys.all, "permissions"] as const,
  userPermissions: (userId: number) =>
    [...adminUserKeys.permissions(), userId] as const,
  catalog: () => [...adminUserKeys.all, "permission-catalog"] as const,
};

/**
 * Retrieves all users available to the administrator.
 *
 * @returns User listing and total count.
 */
export async function getAdminUsers(): Promise<AdminUsersResult> {
  const response =
    await clientApi<AdminUsersApiResponse<AdminUsersResult>>("/admin/users");

  return response.data;
}

/**
 * Retrieves one user by ID.
 *
 * @param userId Target user identifier.
 * @returns Requested user.
 */
export async function getAdminUser(userId: number): Promise<AdminUser> {
  const response = await clientApi<AdminUsersApiResponse<AdminUser>>(
    `/admin/users/${userId}`,
  );

  return response.data;
}

/**
 * Creates a new STAFF account.
 *
 * @param payload Staff account information.
 * @returns Created staff account.
 */
export async function createAdminStaff(
  payload: CreateStaffPayload,
): Promise<AdminUser> {
  const response = await clientApi<AdminUsersApiResponse<AdminUser>>(
    "/admin/users",
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
  );

  return response.data;
}

/**
 * Updates a user's role.
 *
 * @param userId Target user identifier.
 * @param role New user role.
 * @returns Updated user.
 */
export async function updateAdminUserRole(
  userId: number,
  role: AdminUserRole,
): Promise<AdminUser> {
  const response = await clientApi<AdminUsersApiResponse<AdminUser>>(
    `/admin/users/${userId}/role`,
    {
      method: "PATCH",
      body: JSON.stringify({ role }),
    },
  );

  return response.data;
}

/**
 * Updates a user's account status.
 *
 * @param userId Target user identifier.
 * @param payload New account status.
 * @returns Updated user.
 */
export async function updateAdminUserStatus(
  userId: number,
  payload: UpdateAdminUserStatusPayload,
): Promise<AdminUser> {
  const response = await clientApi<AdminUsersApiResponse<AdminUser>>(
    `/admin/users/${userId}/status`,
    {
      method: "PATCH",
      body: JSON.stringify(payload),
    },
  );

  return response.data;
}

/**
 * Retrieves the registered permission catalog.
 *
 * @returns Available permission codes.
 */
export async function getAdminPermissionCatalog(): Promise<string[]> {
  const response = await clientApi<
    AdminUsersApiResponse<AdminPermissionCatalog>
  >("/admin/permissions/catalog");

  return response.data.permissions;
}

/**
 * Retrieves the permissions assigned to a STAFF user.
 *
 * @param userId Target staff identifier.
 * @returns Assigned permission codes.
 */
export async function getAdminUserPermissions(
  userId: number,
): Promise<string[]> {
  const response = await clientApi<AdminUsersApiResponse<string[]>>(
    `/admin/permissions/users/${userId}`,
  );

  return response.data;
}

/**
 * Replaces all permissions assigned to a STAFF user.
 *
 * @param userId Target staff identifier.
 * @param payload New permission codes.
 * @returns Updated permission codes.
 */
export async function replaceAdminUserPermissions(
  userId: number,
  payload: ReplaceAdminUserPermissionsPayload,
): Promise<string[]> {
  const response = await clientApi<AdminUsersApiResponse<string[]>>(
    `/admin/permissions/users/${userId}`,
    {
      method: "PUT",
      body: JSON.stringify(payload),
    },
  );

  return response.data;
}
