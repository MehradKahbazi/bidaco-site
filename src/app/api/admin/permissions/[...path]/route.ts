import { NextRequest, NextResponse } from "next/server";

import {
  isSameOriginRequest,
  proxyAuthenticatedUserRequest,
} from "@/lib/api/auth-bff";

/**
 * Defines dynamic administrative permission route parameters.
 */
type AdminPermissionRouteContext = {
  params: Promise<{
    path: string[];
  }>;
};

/**
 * Validates a permission API path and HTTP method.
 *
 * @param path Dynamic route segments.
 * @param method Incoming HTTP method.
 * @returns Whether the requested operation is supported.
 */
function isAllowedPath(path: string[], method: string): boolean {
  if (!Array.isArray(path) || path.length === 0) {
    return false;
  }

  if (method === "GET") {
    if (path.length === 1) {
      return path[0] === "me" || path[0] === "catalog";
    }

    return (
      path.length === 2 && path[0] === "users" && /^[1-9]\d*$/.test(path[1])
    );
  }

  if (method === "PUT") {
    return (
      path.length === 2 && path[0] === "users" && /^[1-9]\d*$/.test(path[1])
    );
  }

  return false;
}

/**
 * Handles administrative permission API requests.
 *
 * @param request Incoming request.
 * @param context Dynamic route parameters.
 * @returns Backend response with its original HTTP status.
 */
async function handlePermissionRequest(
  request: NextRequest,
  context: AdminPermissionRouteContext,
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

  return proxyAuthenticatedUserRequest(
    request,
    `/permissions/${path.join("/")}`,
  );
}

/**
 * Retrieves permission catalog or user permissions.
 */
export async function GET(
  request: NextRequest,
  context: AdminPermissionRouteContext,
): Promise<NextResponse> {
  return handlePermissionRequest(request, context);
}

/**
 * Replaces all permissions assigned to a STAFF user.
 */
export async function PUT(
  request: NextRequest,
  context: AdminPermissionRouteContext,
): Promise<NextResponse> {
  return handlePermissionRequest(request, context);
}
