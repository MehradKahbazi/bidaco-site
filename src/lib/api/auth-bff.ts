import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

const API_BASE_URL = process.env.API_BASE_URL;
const AUTH_COOKIE_NAME = "bidaco_access_token";

const COOKIE_MAX_AGE = Number(process.env.AUTH_COOKIE_MAX_AGE_SECONDS ?? 900);

/**
 * Represents the authenticated user returned by the backend.
 */
type AuthUser = {
  id: number;
  mobile: string | null;
  email: string | null;
  firstName: string | null;
  lastName: string | null;
  role: string;
};

/**
 * Represents the authentication response returned by login/register endpoints.
 */
type AuthResult = {
  accessToken: string;
  tokenType: "Bearer";
  user: AuthUser;
};

/**
 * Represents the backend response structure for GET /auth/me.
 *
 * Unlike login/register responses, the user is directly inside `data`.
 */
type BackendAuthMeResponse = {
  success: boolean;
  data: AuthUser;
  meta: unknown | null;
};

if (!API_BASE_URL) {
  throw new Error("API_BASE_URL is not configured");
}

/**
 * Builds an absolute backend API URL.
 *
 * @param path - Backend endpoint path.
 * @returns Absolute backend URL.
 */
function backendUrl(path: string): string {
  return `${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * Creates a standardized API error response.
 *
 * @param message - Error message or unknown error value.
 * @param status - HTTP status code.
 * @returns JSON error response.
 */
function errorResponse(message: unknown, status: number): NextResponse {
  return NextResponse.json(
    {
      success: false,
      message: typeof message === "string" ? message : "خطا در پردازش درخواست",
    },
    { status },
  );
}

/**
 * Validates that a state-changing request originated from this application.
 *
 * @param request - Incoming Next.js request.
 * @returns Whether the request has the same origin as the application.
 */
export function isSameOriginRequest(request: NextRequest): boolean {
  const origin = request.headers.get("origin");

  return origin === request.nextUrl.origin;
}

/**
 * Proxies a public authentication request to the backend.
 *
 * @param request - Incoming Next.js request.
 * @param path - Backend endpoint path.
 * @returns Backend response with its original HTTP status.
 */
export async function proxyPublicAuthRequest(
  request: NextRequest,
  path: string,
): Promise<NextResponse> {
  try {
    const body = request.method === "GET" ? undefined : await request.text();

    const response = await fetch(backendUrl(path), {
      method: request.method,
      headers: {
        Accept: "application/json",
        ...(body ? { "Content-Type": "application/json" } : {}),
      },
      body,
      cache: "no-store",
    });

    const data = await response.json().catch(() => null);

    return NextResponse.json(data, { status: response.status });
  } catch {
    return errorResponse("ارتباط با سرور برقرار نشد", 502);
  }
}

/**
 * Proxies a public storefront request to the backend without requiring
 * an authenticated user session.
 *
 * @param request - Incoming Next.js request.
 * @param path - Backend endpoint path, including optional query parameters.
 * @returns Backend response with its original HTTP status.
 */
export async function proxyPublicRequest(
  request: NextRequest,
  path: string,
): Promise<NextResponse> {
  if (!["GET", "HEAD"].includes(request.method)) {
    return errorResponse("متد درخواست پشتیبانی نمی‌شود", 405);
  }

  try {
    const response = await fetch(backendUrl(path), {
      method: request.method,
      headers: {
        Accept: "application/json",
      },
      cache: "no-store",
    });

    const result = await response.json().catch(() => null);

    if (result === null) {
      return errorResponse("پاسخ معتبری از سرور دریافت نشد", response.status);
    }

    return NextResponse.json(result, {
      status: response.status,
    });
  } catch {
    return errorResponse("ارتباط با سرور برقرار نشد", 502);
  }
}

/**
 * Stores the access token in an HttpOnly authentication cookie.
 *
 * @param accessToken - JWT access token returned by the backend.
 * @returns Promise resolved after the cookie is stored.
 */
export async function setAuthCookie(accessToken: string): Promise<void> {
  const cookieStore = await cookies();

  cookieStore.set(AUTH_COOKIE_NAME, accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: COOKIE_MAX_AGE,
  });
}

/**
 * Clears the authentication cookie.
 *
 * @returns Promise resolved after the cookie is cleared.
 */
export async function clearAuthCookie(): Promise<void> {
  const cookieStore = await cookies();

  cookieStore.set(AUTH_COOKIE_NAME, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

/**
 * Authenticates a user through the backend and stores the access token.
 *
 * The access token is never exposed to the browser.
 *
 * @param path - Backend authentication endpoint.
 * @param body - Authentication request payload.
 * @returns Sanitized authentication response.
 */
export async function authenticate(
  path: string,
  body: unknown,
): Promise<NextResponse> {
  try {
    const response = await fetch(backendUrl(path), {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      cache: "no-store",
    });

    const result = await response.json().catch(() => null);

    if (!response.ok) {
      return NextResponse.json(result, {
        status: response.status,
      });
    }

    const authResult = result?.data as AuthResult | undefined;

    if (!authResult?.accessToken || !authResult.user) {
      return errorResponse("پاسخ احراز هویت معتبر نیست", 502);
    }

    await setAuthCookie(authResult.accessToken);

    return NextResponse.json(
      {
        success: true,
        data: {
          user: authResult.user,
        },
        meta: result?.meta ?? null,
      },
      { status: response.status },
    );
  } catch {
    return errorResponse("ارتباط با سرور برقرار نشد", 502);
  }
}

/**
 * Retrieves the current authenticated user using the HttpOnly cookie.
 *
 * The backend returns the user directly inside `data`. This function
 * normalizes that response to `{ data: { user } }` for the frontend.
 *
 * @returns Normalized authenticated user response.
 */
export async function getCurrentUser(): Promise<NextResponse> {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

  if (!token) {
    return errorResponse("احراز هویت انجام نشده است", 401);
  }

  try {
    const response = await fetch(backendUrl("/auth/me"), {
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    const result = (await response
      .json()
      .catch(() => null)) as BackendAuthMeResponse | null;

    if (response.status === 401) {
      await clearAuthCookie();
    }

    if (!response.ok) {
      return NextResponse.json(result, {
        status: response.status,
      });
    }

    if (!result?.success || !result.data?.id) {
      return errorResponse("پاسخ اطلاعات کاربر معتبر نیست", 502);
    }

    return NextResponse.json(
      {
        success: true,
        data: {
          user: result.data,
        },
        meta: result.meta ?? null,
      },
      { status: response.status },
    );
  } catch {
    return errorResponse("ارتباط با سرور برقرار نشد", 502);
  }
}

/**
 * Updates the currently authenticated user's profile.
 *
 * @remarks
 * The access token is read server-side from the HttpOnly cookie and is
 * forwarded to the backend as a Bearer token. It is never exposed to
 * the browser.
 *
 * @param body - Profile fields accepted by the backend update endpoint.
 * @returns Backend response and its original HTTP status.
 */
export async function updateCurrentUser(body: unknown): Promise<NextResponse> {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

  if (!token) {
    return errorResponse("احراز هویت انجام نشده است", 401);
  }

  try {
    const response = await fetch(backendUrl("/users/me"), {
      method: "PATCH",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
      cache: "no-store",
    });

    const result = await response.json().catch(() => null);

    if (response.status === 401) {
      await clearAuthCookie();
    }

    return NextResponse.json(
      result ?? {
        success: false,
        message: "پاسخ معتبری از سرور دریافت نشد",
      },
      { status: response.status },
    );
  } catch {
    return errorResponse("ارتباط با سرور برقرار نشد", 502);
  }
}

/**
 * Proxies an authenticated user request to the backend.
 *
 * The access token is read exclusively from the HttpOnly cookie.
 * Multipart form data is parsed and forwarded as FormData to preserve
 * binary file contents and allow fetch to generate a valid boundary.
 *
 * @param request - Incoming Next.js request.
 * @param path - Backend endpoint path.
 * @returns Backend response with its original HTTP status.
 */
export async function proxyAuthenticatedUserRequest(
  request: NextRequest,
  path: string,
): Promise<NextResponse> {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

  if (!token) {
    return errorResponse("احراز هویت انجام نشده است", 401);
  }

  try {
    const hasBody = !["GET", "HEAD"].includes(request.method);
    const contentType = request.headers.get("content-type") ?? "";
    const headers = new Headers({
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    });

    let body: BodyInit | undefined;

    if (hasBody) {
      if (contentType.toLowerCase().includes("multipart/form-data")) {
        body = await request.formData();
      } else {
        const textBody = await request.text();

        if (textBody) {
          body = textBody;

          headers.set("Content-Type", contentType || "application/json");
        }
      }
    }

    const response = await fetch(backendUrl(path), {
      method: request.method,
      headers,
      body,
      cache: "no-store",
    });

    const result = await response.json().catch(() => null);

    if (response.status === 401) {
      await clearAuthCookie();
    }

    if (result === null) {
      return NextResponse.json(
        {
          success: false,
          message: "پاسخ معتبری از سرور دریافت نشد",
        },
        { status: response.status },
      );
    }

    return NextResponse.json(result, {
      status: response.status,
    });
  } catch {
    return errorResponse("ارتباط با سرور برقرار نشد", 502);
  }
}

/**
 * Proxies an authenticated private file response without parsing its body.
 *
 * The backend response stream is forwarded directly to the browser.
 * Only safe response headers required to render the file are exposed.
 *
 * @param path - Backend endpoint path.
 * @returns Private file response with its original HTTP status.
 */
export async function proxyAuthenticatedUserFileRequest(
  path: string,
): Promise<NextResponse> {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

  if (!token) {
    return errorResponse("احراز هویت انجام نشده است", 401);
  }

  try {
    const response = await fetch(backendUrl(path), {
      method: "GET",
      headers: {
        Accept: "image/*",
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    if (response.status === 401) {
      await clearAuthCookie();
    }

    const headers = new Headers();

    for (const headerName of [
      "content-type",
      "content-length",
      "content-disposition",
      "cache-control",
      "x-content-type-options",
    ]) {
      const value = response.headers.get(headerName);

      if (value) {
        headers.set(headerName, value);
      }
    }

    headers.set("Cache-Control", "private, no-store, max-age=0");
    headers.set("X-Content-Type-Options", "nosniff");

    return new NextResponse(response.body, {
      status: response.status,
      headers,
    });
  } catch {
    return errorResponse("دریافت تصویر رسید با خطا مواجه شد", 502);
  }
}
