import { clientApi } from "@/lib/api/client";
import type { ApiResponse } from "@/lib/api/types";

import type {
  UpdatedProfile,
  UpdateProfileInput,
} from "../types/profile-api.types";

/**
 * Updates the authenticated customer's editable profile information.
 *
 * @param input - Editable profile fields.
 * @returns The updated customer profile.
 */
export async function updateProfile(
  input: UpdateProfileInput,
): Promise<UpdatedProfile> {
  const response = await clientApi<ApiResponse<UpdatedProfile>>("/users/me", {
    method: "PATCH",
    body: JSON.stringify(input),
  });

  return response.data;
}
