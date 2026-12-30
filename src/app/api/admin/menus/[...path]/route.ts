import { NextRequest, NextResponse } from "next/server";

import {
  isSameOriginRequest,
  proxyAuthenticatedUserRequest,
} from "@/lib/api/auth-bff";

/**
 * Defines the dynamic path parameters supported by the menu BFF.
 */
type MenuRouteContext = {
  params: Promise<{
    path: string[];
  }>;
};

/**
 * Creates a forbidden response for requests that do not originate
 * from the current application.
 *
 * @returns A JSON response with HTTP 403.
 */
function forbiddenResponse(): NextResponse {
  return NextResponse.json(
    {
      success: false,
      message: "درخواست نامعتبر است",
    },
    { status: 403 },
  );
}

/**
 * Validates menu item identifiers and the reorder endpoint.
 *
 * @param path - URL segments following the menu API route.
 * @returns Whether the requested endpoint is supported.
 */
function isAllowedPath(path: string[]): boolean {
  if (path.length === 1 && path[0] === "reorder") {
    return true;
  }

  return path.length === 1 && /^\d+$/.test(path[0]);
}

/**
 * Maps a validated menu path to its backend endpoint.
 *
 * @param path - Validated URL segments.
 * @returns Backend endpoint path.
 */
function getBackendPath(path: string[]): string {
  return `/admin/menus/${path.join("/")}`;
}

/**
 * Returns a not-found response for unsupported menu endpoints.
 *
 * @returns A JSON response with HTTP 404.
 */
function notFoundResponse(): NextResponse {
  return NextResponse.json(
    {
      success: false,
      message: "مسیر درخواست معتبر نیست",
    },
    { status: 404 },
  );
}

/**
 * Proxies requests for an individual administrative menu item.
 *
 * @param request - Incoming request.
 * @param context - Dynamic menu path parameters.
 * @returns The backend response or a not-found response.
 */
export async function GET(
  request: NextRequest,
  context: MenuRouteContext,
): Promise<NextResponse> {
  const { path } = await context.params;

  if (!isAllowedPath(path) || path[0] === "reorder") {
    return notFoundResponse();
  }

  return proxyAuthenticatedUserRequest(
    request,
    `${getBackendPath(path)}${request.nextUrl.search}`,
  );
}

/**
 * Proxies menu item updates and sibling reordering requests.
 *
 * @param request - Incoming update request.
 * @param context - Dynamic menu path parameters.
 * @returns The backend response or a validation response.
 */
export async function PATCH(
  request: NextRequest,
  context: MenuRouteContext,
): Promise<NextResponse> {
  if (!isSameOriginRequest(request)) {
    return forbiddenResponse();
  }

  const { path } = await context.params;

  if (!isAllowedPath(path)) {
    return notFoundResponse();
  }

  return proxyAuthenticatedUserRequest(request, getBackendPath(path));
}

/**
 * Proxies menu item deletion requests.
 *
 * @param request - Incoming deletion request.
 * @param context - Dynamic menu path parameters.
 * @returns The backend response or a validation response.
 */
export async function DELETE(
  request: NextRequest,
  context: MenuRouteContext,
): Promise<NextResponse> {
  if (!isSameOriginRequest(request)) {
    return forbiddenResponse();
  }

  const { path } = await context.params;

  if (path.length !== 1 || !/^\d+$/.test(path[0])) {
    return notFoundResponse();
  }

  return proxyAuthenticatedUserRequest(request, getBackendPath(path));
}
