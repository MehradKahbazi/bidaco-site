"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { authKeys } from "../api/auth.api";
import { updateProfile } from "../api/profile.api";

import type { UpdateProfileInput } from "../types/profile-api.types";

/**
 * Updates the authenticated customer's profile.
 *
 * After a successful update, the current-user cache is synchronized
 * with the latest profile returned by the backend.
 *
 * @returns React Query mutation for updating the customer profile.
 */
export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: UpdateProfileInput) => updateProfile(input),

    onSuccess: (updatedProfile) => {
      queryClient.setQueryData(authKeys.me(), updatedProfile);
    },
  });
}
