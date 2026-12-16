export type AdminUserRole = "CUSTOMER" | "STAFF" | "ADMIN";

export type AdminUserStatus = "ACTIVE" | "BLOCKED";

/**
 * Represents a user returned by administrative user endpoints.
 */
export interface AdminUser {
  id: number;
  mobile: string | null;
  email: string | null;
  firstName: string | null;
  lastName: string | null;
  role: AdminUserRole;
  status: AdminUserStatus;
  createdAt: string;
  updatedAt: string;
}

/**
 * Represents the complete administrative user listing.
 */
export interface AdminUsersResult {
  items: AdminUser[];
  total: number;
}

/**
 * Standard API response envelope.
 */
export interface AdminUsersApiResponse<T> {
  success: boolean;
  data: T;
  meta: unknown | null;
}

/**
 * Defines the payload used to create a STAFF account.
 */
export interface CreateStaffPayload {
  mobile?: string;
  email?: string;
  password: string;
  firstName?: string;
  lastName?: string;
}

/**
 * Defines the payload used to update a user's role.
 */
export interface UpdateAdminUserRolePayload {
  role: AdminUserRole;
}

/**
 * Defines the payload used to update a user's account status.
 */
export interface UpdateAdminUserStatusPayload {
  status: AdminUserStatus;
}

/**
 * Represents the permission catalog returned by the backend.
 */
export interface AdminPermissionCatalog {
  permissions: string[];
}

/**
 * Defines the payload used to replace a STAFF user's permissions.
 */
export interface ReplaceAdminUserPermissionsPayload {
  permissionCodes: string[];
}
