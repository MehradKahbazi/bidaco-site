"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  cancelMyBulkOrderRequest,
  customerBulkOrderKeys,
  getMyBulkOrderRequest,
  getMyBulkOrderRequests,
  submitMyBulkOrderPaymentEvidence,
} from "../api/bulk-order-requests.api";

import type { SubmitCustomerBulkOrderEvidencePayload } from "../types/bulk-order-request.types";

/**
 * Retrieves the current customer's bulk order request list.
 */
export function useMyBulkOrderRequestList() {
  return useQuery({
    queryKey: customerBulkOrderKeys.list(),
    queryFn: getMyBulkOrderRequests,
    staleTime: 30_000,
    retry: false,
  });
}

/**
 * Retrieves one bulk order request.
 *
 * @param requestId - Request identifier.
 */
export function useMyBulkOrderRequest(requestId: number) {
  return useQuery({
    queryKey: customerBulkOrderKeys.detail(requestId),
    queryFn: () => getMyBulkOrderRequest(requestId),
    enabled: Number.isSafeInteger(requestId) && requestId > 0,
    staleTime: 15_000,
    retry: false,
  });
}

/**
 * Submits payment evidence and refreshes the customer's request data.
 */
export function useSubmitMyBulkOrderPaymentEvidence() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      requestId,
      payload,
    }: {
      requestId: number;
      payload: SubmitCustomerBulkOrderEvidencePayload & {
        receiptFile?: File;
      };
    }) => submitMyBulkOrderPaymentEvidence(requestId, payload),

    onSuccess: async (_data, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: customerBulkOrderKeys.list(),
        }),
        queryClient.invalidateQueries({
          queryKey: customerBulkOrderKeys.detail(variables.requestId),
        }),
      ]);
    },
  });
}

/**
 * Cancels a customer-owned bulk order request.
 *
 * Refreshes the request list and detail after successful cancellation.
 */
export function useCancelMyBulkOrderRequest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (requestId: number) => cancelMyBulkOrderRequest(requestId),

    onSuccess: async (_data, requestId) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: customerBulkOrderKeys.list(),
        }),
        queryClient.invalidateQueries({
          queryKey: customerBulkOrderKeys.detail(requestId),
        }),
      ]);
    },
  });
}
