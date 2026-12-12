import type { AuthUser } from "./auth-api.types";

/**
 * Defines the editable profile fields.
 */
export interface UpdateProfileInput {
  firstName: string;
  lastName: string;
}

/**
 * Represents the updated customer profile returned by the backend.
 */
export type UpdatedProfile = AuthUser;
