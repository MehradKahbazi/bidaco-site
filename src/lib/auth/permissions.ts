import { redirect } from "next/navigation";

import type { AuthUser } from "@/features/account/types/auth-api.types";
import { UserRole } from "@/features/account/types/auth-api.types";
import { requireAdminAccess } from "@/lib/auth/server";

/**
 * Requires the specified permission to access an administrative page.
 *
 * ADMIN users bypass individual permission checks.
 * STAFF users must have the requested permission assigned.
 *
 * @param permissionCode Required permission code.
 * @returns Authenticated user authorized to access the page.
 */
export async function requireAdminPermission(
  permissionCode: string,
): Promise<AuthUser> {
  return requireAdminPermissions(permissionCode);
}

/**
 * Requires all specified permissions to access an administrative page.
 *
 * Permissions are checked against one authenticated access lookup.
 * ADMIN users automatically satisfy every permission requirement.
 *
 * @param permissionCodes Required permission codes.
 * @returns Authenticated user authorized to access the page.
 */
export async function requireAdminPermissions(
  ...permissionCodes: string[]
): Promise<AuthUser> {
  const { user, permissions } = await requireAdminAccess();

  if (user.role === UserRole.ADMIN) {
    return user;
  }

  const hasAllPermissions = permissionCodes.every((permissionCode) =>
    permissions.includes(permissionCode),
  );

  if (!hasAllPermissions) {
    redirect("/");
  }

  return user;
}
