import { NextRequest, NextResponse } from "next/server";

import {
  isSameOriginRequest,
  proxyAuthenticatedUserRequest,
} from "@/lib/api/auth-bff";

/**
 * Defines dynamic administrative user route parameters.
 */
type AdminUserRouteContext = {
  params: Promise<{
    path: string[];
  }>;
};

/**
 * Validates an administrative user API path and HTTP method.
 *
 * @param path Dynamic route segments.
 * @param method Incoming HTTP method.
 * @returns Whether the requested operation is supported.
 */
function isAllowedPath(path: string[], method: string): boolean {
  if (!Array.isArray(path) || path.length === 0) {
    return false;
  }

  if (!/^[1-9]\d*$/.test(path[0])) {
    return false;
  }

  if (method === "GET") {
    return path.length === 1;
  }

  if (method === "PATCH") {
    return path.length === 2 && (path[1] === "role" || path[1] === "status");
  }

  return false;
}

/**
 * Handles administrative user API requests.
 *
 * @param request Incoming request.
 * @param context Dynamic route parameters.
 * @returns Backend response with its original HTTP status.
 */
async function handleUserRequest(
  request: NextRequest,
  context: AdminUserRouteContext,
): Promise<NextResponse> {
  const { path } = await context.params;

  if (!isAllowedPath(path, request.method)) {
    return NextResponse.json(
      {
        success: false,
        message: "مسیر درخواست معتبر نیست",
      },
      { status: 404 },
    );
  }

  if (request.method !== "GET" && !isSameOriginRequest(request)) {
    return NextResponse.json(
      {
        success: false,
        message: "درخواست نامعتبر است",
      },
      { status: 403 },
    );
  }

  return proxyAuthenticatedUserRequest(request, `/users/${path.join("/")}`);
}

/**
 * Retrieves one user by ID.
 */
export async function GET(
  request: NextRequest,
  context: AdminUserRouteContext,
): Promise<NextResponse> {
  return handleUserRequest(request, context);
}

/**
 * Updates a user's role or account status.
 */
export async function PATCH(
  request: NextRequest,
  context: AdminUserRouteContext,
): Promise<NextResponse> {
  return handleUserRequest(request, context);
}
