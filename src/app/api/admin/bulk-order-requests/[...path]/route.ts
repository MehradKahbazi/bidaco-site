import { NextRequest, NextResponse } from "next/server";

import {
  isSameOriginRequest,
  proxyAuthenticatedUserFileRequest,
  proxyAuthenticatedUserRequest,
} from "@/lib/api/auth-bff";

/**
 * Defines the dynamic bulk order request route parameters.
 */
type BulkOrderRequestRouteContext = {
  params: Promise<{
    path: string[];
  }>;
};

/**
 * Checks whether a bulk order request API path is supported.
 *
 * @param path - Segments received from the dynamic route.
 * @param method - Incoming HTTP method.
 * @returns True when the path is valid for the specified method.
 */
function isAllowedPath(path: string[], method: string): boolean {
  if (!Array.isArray(path) || path.length === 0) {
    return false;
  }

  const isValidRequestId = /^[1-9]\d*$/.test(path[0]);

  if (!isValidRequestId) {
    return false;
  }

  if (method === "GET") {
    return (
      path.length === 1 ||
      (path.length === 4 &&
        path[1] === "payment-evidence" &&
        /^[1-9]\d*$/.test(path[2]) &&
        path[3] === "receipt")
    );
  }

  if (method === "POST") {
    return path.length === 2 && path[1] === "payment-evidence";
  }

  if (method === "PATCH") {
    if (
      path.length === 2 &&
      ["confirm", "reject", "ship", "deliver"].includes(path[1])
    ) {
      return true;
    }

    return (
      path.length === 3 &&
      path[1] === "payment-evidence" &&
      /^[1-9]\d*$/.test(path[2])
    );
  }

  return false;
}

/**
 * Builds the backend endpoint from validated route segments.
 *
 * @param path - Validated route segments.
 * @returns Backend API path.
 */
function buildBackendPath(path: string[]): string {
  return `/admin/bulk-order-requests/${path.join("/")}`;
}

/**
 * Retrieves one request or its private payment receipt.
 *
 * @param request - Incoming details request.
 * @param context - Dynamic route parameters.
 * @returns Backend response.
 */
export async function GET(
  request: NextRequest,
  context: BulkOrderRequestRouteContext,
): Promise<NextResponse> {
  const { path } = await context.params;

  if (!isAllowedPath(path, "GET")) {
    return NextResponse.json(
      {
        success: false,
        message: "مسیر درخواست معتبر نیست",
      },
      { status: 404 },
    );
  }

  if (path.length === 4) {
    return proxyAuthenticatedUserFileRequest(buildBackendPath(path));
  }

  return proxyAuthenticatedUserRequest(
    request,
    `${buildBackendPath(path)}${request.nextUrl.search}`,
  );
}

/**
 * Adds administrator-submitted payment evidence.
 *
 * @param request - Incoming evidence submission request.
 * @param context - Dynamic route parameters.
 * @returns Backend response with its original HTTP status.
 *
 * @remarks
 * Same-origin validation protects this state-changing BFF route.
 * Backend guards enforce authentication and authorization.
 */
export async function POST(
  request: NextRequest,
  context: BulkOrderRequestRouteContext,
): Promise<NextResponse> {
  const { path } = await context.params;

  if (!isAllowedPath(path, "POST")) {
    return NextResponse.json(
      {
        success: false,
        message: "مسیر درخواست معتبر نیست",
      },
      { status: 404 },
    );
  }

  if (!isSameOriginRequest(request)) {
    return NextResponse.json(
      {
        success: false,
        message: "درخواست نامعتبر است",
      },
      { status: 403 },
    );
  }

  return proxyAuthenticatedUserRequest(request, buildBackendPath(path));
}

/**
 * Reviews payment evidence or updates a bulk order request status.
 *
 * @param request - Incoming administrative update request.
 * @param context - Dynamic route parameters.
 * @returns Backend response with its original HTTP status.
 *
 * @remarks
 * Same-origin validation protects all state-changing operations.
 * Backend guards enforce permissions and business rules.
 */
export async function PATCH(
  request: NextRequest,
  context: BulkOrderRequestRouteContext,
): Promise<NextResponse> {
  const { path } = await context.params;

  if (!isAllowedPath(path, "PATCH")) {
    return NextResponse.json(
      {
        success: false,
        message: "مسیر درخواست معتبر نیست",
      },
      { status: 404 },
    );
  }

  if (!isSameOriginRequest(request)) {
    return NextResponse.json(
      {
        success: false,
        message: "درخواست نامعتبر است",
      },
      { status: 403 },
    );
  }

  return proxyAuthenticatedUserRequest(request, buildBackendPath(path));
}
