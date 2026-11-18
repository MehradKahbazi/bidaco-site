"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  addressKeys,
  createAddress,
  deleteAddress,
  getAddresses,
  setDefaultAddress,
  updateAddress,
} from "../api/addresses.api";

import type { AddressFormValues, UserAddress } from "../types/address.types";

/**
 * Retrieves the authenticated user's saved addresses.
 *
 * @returns TanStack Query result containing the address list.
 */
export function useAddresses() {
  return useQuery({
    queryKey: addressKeys.list(),
    queryFn: getAddresses,
    staleTime: 60 * 1000,
    retry: false,
  });
}

/**
 * Creates a saved address and refreshes the address list after success.
 *
 * @returns Mutation for creating an address.
 */
export function useCreateAddress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (values: AddressFormValues) => createAddress(values),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: addressKeys.list(),
      });
    },
  });
}

/**
 * Updates a saved address and refreshes the address list after success.
 *
 * @returns Mutation for updating an address.
 */
export function useUpdateAddress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, values }: { id: number; values: AddressFormValues }) =>
      updateAddress(id, values),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: addressKeys.list(),
      });
    },
  });
}

/**
 * Deletes a saved address and refreshes the address list after success.
 *
 * @returns Mutation for deleting an address.
 */
export function useDeleteAddress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteAddress(id),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: addressKeys.list(),
      });
    },
  });
}

/**
 * Sets a saved address as the default delivery address.
 *
 * @remarks
 * The cached address list is updated immediately using the successful
 * backend response. All other addresses are marked as non-default.
 * The query is then invalidated to synchronize the cache with the server.
 *
 * @returns Mutation for changing the default address.
 */
export function useSetDefaultAddress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => setDefaultAddress(id),

    onSuccess: async (updatedAddress: UserAddress) => {
      queryClient.setQueryData<UserAddress[]>(
        addressKeys.list(),
        (currentAddresses) => {
          if (!currentAddresses) {
            return currentAddresses;
          }

          return currentAddresses.map((address) => ({
            ...address,
            isDefault: address.id === updatedAddress.id,
          }));
        },
      );

      await queryClient.invalidateQueries({
        queryKey: addressKeys.list(),
      });
    },
  });
}
