import { clientApi } from "@/lib/api/client";
import type { ApiResponse } from "@/lib/api/types";

import type {
  AddressFormValues,
  CreateAddressInput,
  UpdateAddressInput,
  UserAddress,
} from "../types/address.types";

/**
 * Represents the address structure returned by the backend.
 *
 * @remarks
 * The backend uses `receiverName`, while the frontend model uses
 * `recipientName`. The API layer normalizes this difference.
 */
type BackendAddress = Omit<UserAddress, "recipientName"> & {
  receiverName: string;
};

/**
 * Converts a backend address into the frontend address model.
 *
 * @param address - Address returned by the backend.
 * @returns Address normalized for frontend components.
 */
function normalizeAddress(address: BackendAddress): UserAddress {
  const { receiverName, ...rest } = address;

  return {
    ...rest,
    recipientName: receiverName,
  };
}

/**
 * Converts frontend form values into the backend create payload.
 *
 * @param values - Values collected by the address form.
 * @returns Payload accepted by the backend create endpoint.
 */
function toCreateAddressInput(values: AddressFormValues): CreateAddressInput {
  return {
    title: values.title?.trim() || null,
    receiverName: values.recipientName,
    mobile: values.mobile,
    province: values.province,
    city: values.city,
    postalCode: values.postalCode,
    address: values.address,
  };
}

/**
 * Converts frontend form values into the backend update payload.
 *
 * @param values - Values collected by the address form.
 * @returns Partial payload accepted by the backend update endpoint.
 */
function toUpdateAddressInput(values: AddressFormValues): UpdateAddressInput {
  return {
    title: values.title?.trim() || null,
    receiverName: values.recipientName,
    mobile: values.mobile,
    province: values.province,
    city: values.city,
    postalCode: values.postalCode,
    address: values.address,
  };
}

/**
 * Query keys used by the address API.
 *
 * @remarks
 * Keeping these keys centralized allows queries and mutations to
 * invalidate the same cached address list.
 */
export const addressKeys = {
  all: ["account", "addresses"] as const,
  list: () => [...addressKeys.all, "list"] as const,
};

/**
 * Retrieves all saved addresses belonging to the authenticated user.
 *
 * @returns Normalized list of saved addresses.
 */
export async function getAddresses(): Promise<UserAddress[]> {
  const response = await clientApi<ApiResponse<BackendAddress[]>>(
    "/users/me/addresses",
  );

  return response.data.map(normalizeAddress);
}

/**
 * Creates a new saved address for the authenticated user.
 *
 * @param values - Address form values.
 * @returns The newly created normalized address.
 */
export async function createAddress(
  values: AddressFormValues,
): Promise<UserAddress> {
  const response = await clientApi<ApiResponse<BackendAddress>>(
    "/users/me/addresses",
    {
      method: "POST",
      body: JSON.stringify(toCreateAddressInput(values)),
    },
  );

  return normalizeAddress(response.data);
}

/**
 * Updates an existing saved address.
 *
 * @param id - Numeric identifier of the address to update.
 * @param values - Updated address form values.
 * @returns The updated normalized address.
 */
export async function updateAddress(
  id: number,
  values: AddressFormValues,
): Promise<UserAddress> {
  const response = await clientApi<ApiResponse<BackendAddress>>(
    `/users/me/addresses/${id}`,
    {
      method: "PATCH",
      body: JSON.stringify(toUpdateAddressInput(values)),
    },
  );

  return normalizeAddress(response.data);
}

/**
 * Deletes a saved address belonging to the authenticated user.
 *
 * @param id - Numeric identifier of the address to delete.
 * @returns Backend deletion confirmation.
 */
export async function deleteAddress(
  id: number,
): Promise<{ id: number; deleted: boolean }> {
  const response = await clientApi<
    ApiResponse<{ id: number; deleted: boolean }>
  >(`/users/me/addresses/${id}`, {
    method: "DELETE",
  });

  return response.data;
}

/**
 * Sets an existing address as the user's default delivery address.
 *
 * @param id - Numeric identifier of the address to make default.
 * @returns The backend response.
 */
export async function setDefaultAddress(id: number): Promise<UserAddress> {
  const response = await clientApi<ApiResponse<BackendAddress>>(
    `/users/me/addresses/${id}/default`,
    {
      method: "PATCH",
    },
  );

  return normalizeAddress(response.data);
}
