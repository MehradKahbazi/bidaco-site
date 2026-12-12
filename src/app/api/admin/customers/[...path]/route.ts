import { NextRequest, NextResponse } from "next/server";

import {
  isSameOriginRequest,
  proxyAuthenticatedUserRequest,
} from "@/lib/api/auth-bff";

/**
 * Defines dynamic administrative customer route parameters.
 */
type AdminCustomerRouteContext = {
  params: Promise<{
    path: string[];
  }>;
};

/**
 * Validates an administrative customer API path and HTTP method.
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
    return path.length === 2 && path[1] === "status";
  }

  return false;
}

/**
 * Handles administrative customer API requests.
 *
 * @param request Incoming request.
 * @param context Dynamic route parameters.
 * @returns Backend response with its original HTTP status.
 */
async function handleCustomerRequest(
  request: NextRequest,
  context: AdminCustomerRouteContext,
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
    `/admin/customers/${path.join("/")}`,
  );
}

/**
 * Retrieves one customer.
 */
export async function GET(
  request: NextRequest,
  context: AdminCustomerRouteContext,
): Promise<NextResponse> {
  return handleCustomerRequest(request, context);
}

/**
 * Updates a customer account status.
 */
export async function PATCH(
  request: NextRequest,
  context: AdminCustomerRouteContext,
): Promise<NextResponse> {
  return handleCustomerRequest(request, context);
}
