"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  adminCouponKeys,
  createAdminCoupon,
  deleteAdminCoupon,
  getAdminCoupon,
  getAdminCoupons,
  updateAdminCoupon,
} from "../api/discounts.api";

import type {
  AdminCouponListParams,
  CreateAdminCouponPayload,
  UpdateAdminCouponPayload,
} from "../types/coupon-api.types";

/**
 * Invalidates all administrative coupon queries.
 *
 * @param queryClient - Active React Query client.
 * @returns Promise resolved after query invalidation.
 */
async function invalidateCouponQueries(
  queryClient: ReturnType<typeof useQueryClient>,
): Promise<void> {
  await queryClient.invalidateQueries({
    queryKey: adminCouponKeys.all,
  });
}

/**
 * Retrieves a paginated administrative coupon list.
 *
 * @param params - Pagination and filtering parameters.
 * @returns Administrative coupon list query.
 */
export function useAdminCouponList(params: AdminCouponListParams) {
  return useQuery({
    queryKey: adminCouponKeys.list(params),
    queryFn: () => getAdminCoupons(params),
    staleTime: 60 * 1000,
    retry: false,
  });
}

/**
 * Retrieves one administrative coupon.
 *
 * @param couponId - Coupon database identifier.
 * @returns Administrative coupon detail query.
 */
export function useAdminCoupon(couponId: number) {
  return useQuery({
    queryKey: adminCouponKeys.detail(couponId),
    queryFn: () => getAdminCoupon(couponId),
    enabled: Number.isInteger(couponId) && couponId > 0,
    retry: false,
  });
}

/**
 * Creates an administrative coupon.
 *
 * @returns Coupon creation mutation.
 */
export function useCreateAdminCoupon() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateAdminCouponPayload) =>
      createAdminCoupon(payload),
    onSuccess: () => invalidateCouponQueries(queryClient),
  });
}

/**
 * Updates an administrative coupon.
 *
 * @returns Coupon update mutation.
 */
export function useUpdateAdminCoupon() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      couponId,
      payload,
    }: {
      couponId: number;
      payload: UpdateAdminCouponPayload;
    }) => updateAdminCoupon(couponId, payload),
    onSuccess: () => invalidateCouponQueries(queryClient),
  });
}

/**
 * Deletes an administrative coupon.
 *
 * @returns Coupon deletion mutation.
 */
export function useDeleteAdminCoupon() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (couponId: number) => deleteAdminCoupon(couponId),
    onSuccess: () => invalidateCouponQueries(queryClient),
  });
}
