import { NextRequest, NextResponse } from "next/server";

import {
  isSameOriginRequest,
  proxyAuthenticatedUserRequest,
} from "@/lib/api/auth-bff";

/**
 * Defines the dynamic banner route parameters.
 */
type BannerRouteContext = {
  params: Promise<{
    path: string[];
  }>;
};

/**
 * Creates a forbidden response for requests from an invalid origin.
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
 * Validates supported banner item paths.
 *
 * @param path URL segments following the banner API route.
 * @returns Whether the requested path is supported.
 */
function isAllowedPath(path: string[]): boolean {
  return path.length === 1 && /^\d+$/.test(path[0]);
}

/**
 * Creates the corresponding backend banner endpoint.
 *
 * @param path Validated URL segments.
 * @returns Backend endpoint path.
 */
function getBackendPath(path: string[]): string {
  return `/admin/banners/${path.join("/")}`;
}

/**
 * Creates a not-found response for unsupported paths.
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
 * Proxies requests for individual administrative banners.
 *
 * @param request Incoming request.
 * @param context Dynamic route parameters.
 * @returns Backend response or a not-found response.
 */
export async function GET(
  request: NextRequest,
  context: BannerRouteContext,
): Promise<NextResponse> {
  const { path } = await context.params;

  if (!isAllowedPath(path)) {
    return notFoundResponse();
  }

  return proxyAuthenticatedUserRequest(
    request,
    `${getBackendPath(path)}${request.nextUrl.search}`,
  );
}

/**
 * Proxies banner update requests after validating the request origin.
 *
 * @param request Incoming update request.
 * @param context Dynamic route parameters.
 * @returns Backend response or a validation response.
 */
export async function PATCH(
  request: NextRequest,
  context: BannerRouteContext,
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
 * Proxies banner deletion requests after validating the request origin.
 *
 * @param request Incoming deletion request.
 * @param context Dynamic route parameters.
 * @returns Backend response or a validation response.
 */
export async function DELETE(
  request: NextRequest,
  context: BannerRouteContext,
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
