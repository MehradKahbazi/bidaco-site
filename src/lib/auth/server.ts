import "server-only";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { AuthUser } from "@/features/account/types/auth-api.types";
import { UserRole } from "@/features/account/types/auth-api.types";

const API_BASE_URL = process.env.API_BASE_URL;
const AUTH_COOKIE_NAME = "bidaco_access_token";

/**
 * Represents the actual backend response for GET /auth/me.
 *
 * The backend returns the authenticated user directly inside `data`.
 */
type AuthMeResponse = {
  success: boolean;
  data: AuthUser;
  meta: unknown | null;
};

if (!API_BASE_URL) {
  throw new Error("API_BASE_URL is not configured");
}

/**
 * Retrieves the authenticated user from the backend.
 *
 * The access token is read from the HttpOnly cookie and sent to the
 * backend as a Bearer token. Invalid or unavailable authentication
 * returns null instead of throwing an error.
 *
 * @returns Authenticated user or null when authentication is unavailable.
 */
export async function getServerAuthUser(): Promise<AuthUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

  if (!token) {
    return null;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/auth/me`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    if (!response.ok) {
      return null;
    }

    const result = (await response.json()) as AuthMeResponse;

    if (!result.success || !result.data?.id) {
      return null;
    }

    return result.data;
  } catch {
    return null;
  }
}

/**
 * Requires an authenticated user.
 *
 * Redirects unauthenticated visitors to the login page.
 *
 * @returns Authenticated user.
 */
export async function requireAuthUser(): Promise<AuthUser> {
  const user = await getServerAuthUser();

  if (!user) {
    redirect("/login");
  }

  return user;
}

/**
 * Requires an authenticated administrator.
 *
 * Redirects unauthenticated users to login and non-admin users
 * to the storefront homepage.
 *
 * @returns Authenticated administrator.
 */
export async function requireAdmin(): Promise<AuthUser> {
  const user = await requireAuthUser();

  if (user.role !== UserRole.ADMIN) {
    redirect("/");
  }

  return user;
}
