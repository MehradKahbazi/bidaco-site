"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  adminUserKeys,
  createAdminStaff,
  replaceAdminUserPermissions,
  updateAdminUserRole,
  updateAdminUserStatus,
} from "../api/admin-users.api";

import type {
  AdminUserRole,
  CreateStaffPayload,
  ReplaceAdminUserPermissionsPayload,
  UpdateAdminUserStatusPayload,
} from "../types/admin-users.types";

/**
 * Invalidates administrative user listing and detail queries.
 *
 * @param queryClient Active React Query client.
 * @returns Promise resolved after invalidation.
 */
async function invalidateAdminUserQueries(
  queryClient: ReturnType<typeof useQueryClient>,
): Promise<void> {
  await queryClient.invalidateQueries({
    queryKey: adminUserKeys.all,
  });
}

/**
 * Creates a STAFF account.
 *
 * @returns Staff creation mutation.
 */
export function useCreateAdminStaff() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateStaffPayload) => createAdminStaff(payload),
    onSuccess: () => invalidateAdminUserQueries(queryClient),
  });
}

/**
 * Updates a user's role.
 *
 * @returns User role update mutation.
 */
export function useUpdateAdminUserRole() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ userId, role }: { userId: number; role: AdminUserRole }) =>
      updateAdminUserRole(userId, role),
    onSuccess: () => invalidateAdminUserQueries(queryClient),
  });
}

/**
 * Updates a user's account status.
 *
 * @returns User status update mutation.
 */
export function useUpdateAdminUserStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      userId,
      payload,
    }: {
      userId: number;
      payload: UpdateAdminUserStatusPayload;
    }) => updateAdminUserStatus(userId, payload),
    onSuccess: () => invalidateAdminUserQueries(queryClient),
  });
}

/**
 * Replaces all permissions assigned to a STAFF user.
 *
 * @returns Permission replacement mutation.
 */
export function useReplaceAdminUserPermissions() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      userId,
      payload,
    }: {
      userId: number;
      payload: ReplaceAdminUserPermissionsPayload;
    }) => replaceAdminUserPermissions(userId, payload),
    onSuccess: async (_permissions, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: adminUserKeys.userPermissions(variables.userId),
        }),
        queryClient.invalidateQueries({
          queryKey: adminUserKeys.lists(),
        }),
      ]);
    },
  });
}
