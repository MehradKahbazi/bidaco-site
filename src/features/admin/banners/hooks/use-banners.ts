"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  bannerKeys,
  createAdminBanner,
  deleteAdminBanner,
  getAdminBanner,
  getAdminBanners,
  getPublicBanners,
  updateAdminBanner,
} from "../api/banners.api";

import type {
  BannerPlacement,
  CreateBannerPayload,
  UpdateBannerPayload,
} from "../types/banner.types";

/**
 * Invalidates administrative and public banner queries after mutations.
 *
 * @param queryClient TanStack Query client instance.
 * @returns A promise that resolves after related queries are invalidated.
 */
async function invalidateBannerQueries(
  queryClient: ReturnType<typeof useQueryClient>,
): Promise<void> {
  await Promise.all([
    queryClient.invalidateQueries({
      queryKey: bannerKeys.adminLists(),
    }),
    queryClient.invalidateQueries({
      queryKey: bannerKeys.adminDetails(),
    }),
    queryClient.invalidateQueries({
      queryKey: bannerKeys.public(),
    }),
  ]);
}

/**
 * Retrieves administrative banners.
 *
 * @param placement Optional placement filter.
 * @returns Query state containing matching banners.
 */
export function useAdminBanners(placement?: BannerPlacement) {
  return useQuery({
    queryKey: bannerKeys.adminList(placement),
    queryFn: () => getAdminBanners(placement),
  });
}

/**
 * Retrieves one administrative banner.
 *
 * @param id Banner identifier, or null when unavailable.
 * @returns Query state containing the requested banner.
 */
export function useAdminBanner(id: number | null) {
  return useQuery({
    queryKey:
      id !== null ? bannerKeys.adminDetail(id) : bannerKeys.adminDetails(),
    queryFn: () => {
      if (id === null) {
        throw new Error("Banner identifier is required.");
      }

      return getAdminBanner(id);
    },
    enabled: id !== null,
  });
}

/**
 * Creates a banner and refreshes related queries.
 *
 * @returns Mutation state and the create operation.
 */
export function useCreateAdminBanner() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateBannerPayload) => createAdminBanner(payload),
    onSuccess: () => invalidateBannerQueries(queryClient),
  });
}

/**
 * Updates a banner and refreshes related queries.
 *
 * @returns Mutation state and the update operation.
 */
export function useUpdateAdminBanner() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: number;
      payload: UpdateBannerPayload;
    }) => updateAdminBanner(id, payload),
    onSuccess: () => invalidateBannerQueries(queryClient),
  });
}

/**
 * Deletes a banner and refreshes related queries.
 *
 * @returns Mutation state and the delete operation.
 */
export function useDeleteAdminBanner() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteAdminBanner(id),
    onSuccess: () => invalidateBannerQueries(queryClient),
  });
}

/**
 * Retrieves public banners for a storefront placement.
 *
 * @param placement Requested placement.
 * @returns Query state containing visible banners.
 */
export function usePublicBanners(placement: BannerPlacement) {
  return useQuery({
    queryKey: bannerKeys.publicPlacement(placement),
    queryFn: () => getPublicBanners(placement),
    staleTime: 5 * 60 * 1000,
  });
}
