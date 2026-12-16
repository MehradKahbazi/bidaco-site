"use client";

import { useQuery } from "@tanstack/react-query";

import {
  adminUserKeys,
  getAdminPermissionCatalog,
  getAdminUser,
  getAdminUserPermissions,
  getAdminUsers,
} from "../api/admin-users.api";

/**
 * Retrieves all administrative users.
 *
 * @returns React Query result containing the user listing.
 */
export function useAdminUsers() {
  return useQuery({
    queryKey: adminUserKeys.lists(),
    queryFn: getAdminUsers,
    staleTime: 15 * 1000,
    retry: false,
  });
}

/**
 * Retrieves one administrative user.
 *
 * @param userId Target user identifier.
 * @returns React Query result for the requested user.
 */
export function useAdminUser(userId: number) {
  return useQuery({
    queryKey: adminUserKeys.detail(userId),
    queryFn: () => getAdminUser(userId),
    enabled: Number.isSafeInteger(userId) && userId > 0,
    staleTime: 15 * 1000,
    retry: false,
  });
}

/**
 * Retrieves the permission catalog.
 *
 * @returns React Query result containing available permission codes.
 */
export function useAdminPermissionCatalog() {
  return useQuery({
    queryKey: adminUserKeys.catalog(),
    queryFn: getAdminPermissionCatalog,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
}

/**
 * Retrieves permissions assigned to a STAFF user.
 *
 * @param userId Target staff identifier.
 * @returns React Query result containing assigned permission codes.
 */
export function useAdminUserPermissions(userId: number) {
  return useQuery({
    queryKey: adminUserKeys.userPermissions(userId),
    queryFn: () => getAdminUserPermissions(userId),
    enabled: Number.isSafeInteger(userId) && userId > 0,
    staleTime: 15 * 1000,
    retry: false,
  });
}
