import "server-only";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import type { AuthUser } from "@/features/account/types/auth-api.types";
import { UserRole } from "@/features/account/types/auth-api.types";

const API_BASE_URL = process.env.API_BASE_URL;
const AUTH_COOKIE_NAME = "bidaco_access_token";

type ApiResponse<T> = {
  success: boolean;
  data: T;
  meta: unknown | null;
};

export type AdminAccessContext = {
  user: AuthUser;
  permissions: string[];
};

if (!API_BASE_URL) {
  throw new Error("API_BASE_URL is not configured");
}

/**
 * Retrieves the authenticated user from the backend.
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

    const result = (await response.json()) as ApiResponse<AuthUser>;

    if (!result.success || !result.data?.id) {
      return null;
    }

    return result.data;
  } catch {
    return null;
  }
}

/**
 * Retrieves permissions assigned to the authenticated user.
 *
 * @param user - Authenticated user.
 * @returns Assigned permission codes, or an empty array on failure.
 */
async function getServerUserPermissions(user: AuthUser): Promise<string[]> {
  if (user.role === UserRole.ADMIN) {
    return [];
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

  if (!token) {
    return [];
  }

  try {
    const response = await fetch(`${API_BASE_URL}/permissions/me`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    if (!response.ok) {
      return [];
    }

    const result = (await response.json()) as ApiResponse<string[]>;

    return result.success && Array.isArray(result.data) ? result.data : [];
  } catch {
    return [];
  }
}

/**
 * Requires an authenticated user.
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
 * @returns Authenticated administrator.
 */
export async function requireAdmin(): Promise<AuthUser> {
  const user = await requireAuthUser();

  if (user.role !== UserRole.ADMIN) {
    redirect("/");
  }

  return user;
}

/**
 * Requires an administrator or a STAFF user with at least one permission.
 *
 * @returns User identity and assigned permission codes.
 */
export async function requireAdminAccess(): Promise<AdminAccessContext> {
  const user = await requireAuthUser();

  if (user.role === UserRole.ADMIN) {
    return {
      user,
      permissions: [],
    };
  }

  if (user.role !== UserRole.STAFF) {
    redirect("/");
  }

  const permissions = await getServerUserPermissions(user);

  if (permissions.length === 0) {
    redirect("/");
  }

  return {
    user,
    permissions,
  };
}
