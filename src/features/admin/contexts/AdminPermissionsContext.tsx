"use client";

import { createContext, useContext } from "react";

import { UserRole } from "@/features/account/types/auth-api.types";

type AdminPermissionsContextValue = {
  role: UserRole;
  permissions: string[];
};

const AdminPermissionsContext =
  createContext<AdminPermissionsContextValue | null>(null);

/**
 * Provides the authenticated administrator role and permissions.
 *
 * @param props - Authorization data and child components.
 * @returns Permission context provider.
 */
export function AdminPermissionsProvider({
  role,
  permissions,
  children,
}: AdminPermissionsContextValue & {
  children: React.ReactNode;
}) {
  return (
    <AdminPermissionsContext.Provider value={{ role, permissions }}>
      {children}
    </AdminPermissionsContext.Provider>
  );
}

/**
 * Checks whether the current user has the requested permission.
 *
 * ADMIN users automatically have access to every permission.
 *
 * @param permissionCode - Permission code to check.
 * @returns Whether the current user is authorized.
 */
export function useAdminPermission(permissionCode: string): boolean {
  const context = useContext(AdminPermissionsContext);

  if (!context) {
    throw new Error(
      "useAdminPermission must be used within AdminPermissionsProvider.",
    );
  }

  return (
    context.role === UserRole.ADMIN ||
    context.permissions.includes(permissionCode)
  );
}
