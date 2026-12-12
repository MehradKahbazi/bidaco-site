import type { AuthUser } from "./auth-api.types";

/**
 * Defines the profile fields that an authenticated customer can update.
 */
export interface UpdateProfileInput {
  firstName: string;
  lastName: string;
  mobile: string | null;
  email: string | null;
}

/**
 * Represents the updated customer profile returned by the backend.
 */
export type UpdatedProfile = AuthUser;
