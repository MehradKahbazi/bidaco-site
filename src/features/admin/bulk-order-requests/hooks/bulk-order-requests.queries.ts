"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  addAdminBulkOrderPaymentEvidence,
  bulkOrderRequestKeys,
  confirmAdminBulkOrderRequest,
  getAdminBulkOrderRequest,
  getAdminBulkOrderRequests,
  rejectAdminBulkOrderRequest,
  reviewAdminBulkOrderPaymentEvidence,
} from "../api/bulk-order-requests.api";

import type {
  CreateBulkOrderPaymentEvidencePayload,
  RejectBulkOrderRequestPayload,
  ReviewBulkOrderPaymentEvidencePayload,
} from "../types/bulk-order-request.types";

/**
 * Invalidates bulk order request list and detail queries.
 *
 * @param queryClient - Active React Query client.
 * @returns Promise resolved after invalidation.
 */
async function invalidateBulkOrderRequestQueries(
  queryClient: ReturnType<typeof useQueryClient>,
): Promise<void> {
  await queryClient.invalidateQueries({
    queryKey: bulkOrderRequestKeys.all,
  });
}

/**
 * Retrieves the administrative bulk order request list.
 */
export function useAdminBulkOrderRequestList() {
  return useQuery({
    queryKey: bulkOrderRequestKeys.lists(),
    queryFn: getAdminBulkOrderRequests,
    staleTime: 30 * 1000,
    retry: false,
  });
}

/**
 * Retrieves one bulk order request and its payment details.
 *
 * @param requestId - Request identifier.
 */
export function useAdminBulkOrderRequest(requestId: number) {
  return useQuery({
    queryKey: bulkOrderRequestKeys.detail(requestId),
    queryFn: () => getAdminBulkOrderRequest(requestId),
    enabled: Number.isInteger(requestId) && requestId > 0,
    staleTime: 15 * 1000,
    retry: false,
  });
}

/**
 * Adds administrator-submitted payment evidence.
 */
export function useAddAdminBulkOrderPaymentEvidence() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      requestId,
      payload,
    }: {
      requestId: number;
      payload: CreateBulkOrderPaymentEvidencePayload & {
        receiptFile?: File;
      };
    }) => addAdminBulkOrderPaymentEvidence(requestId, payload),
    onSuccess: () => invalidateBulkOrderRequestQueries(queryClient),
  });
}

/**
 * Reviews one payment evidence record.
 */
export function useReviewAdminBulkOrderPaymentEvidence() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      requestId,
      evidenceId,
      payload,
    }: {
      requestId: number;
      evidenceId: number;
      payload: ReviewBulkOrderPaymentEvidencePayload;
    }) => reviewAdminBulkOrderPaymentEvidence(requestId, evidenceId, payload),
    onSuccess: () => invalidateBulkOrderRequestQueries(queryClient),
  });
}

/**
 * Confirms a bulk order request.
 */
export function useConfirmAdminBulkOrderRequest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (requestId: number) => confirmAdminBulkOrderRequest(requestId),
    onSuccess: () => invalidateBulkOrderRequestQueries(queryClient),
  });
}

/**
 * Rejects a bulk order request.
 */
export function useRejectAdminBulkOrderRequest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      requestId,
      payload,
    }: {
      requestId: number;
      payload: RejectBulkOrderRequestPayload;
    }) => rejectAdminBulkOrderRequest(requestId, payload),
    onSuccess: () => invalidateBulkOrderRequestQueries(queryClient),
  });
}
