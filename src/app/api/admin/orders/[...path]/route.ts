import { NextRequest, NextResponse } from "next/server";

import {
  isSameOriginRequest,
  proxyAuthenticatedUserRequest,
} from "@/lib/api/auth-bff";

/**
 * Defines dynamic administrative order route parameters.
 */
type AdminOrderRouteContext = {
  params: Promise<{
    path: string[];
  }>;
};

/**
 * Validates an order API path and its HTTP method.
 *
 * @param path - Dynamic route segments.
 * @param method - Incoming HTTP method.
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
    return path.length === 2 && ["status", "cancel"].includes(path[1]);
  }

  return false;
}

/**
 * Retrieves one order or applies an administrative order operation.
 *
 * @param request - Incoming request.
 * @param context - Dynamic route parameters.
 * @returns Backend response with its original HTTP status.
 */
async function handleOrderRequest(
  request: NextRequest,
  context: AdminOrderRouteContext,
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
    `/admin/orders/${path.join("/")}`,
  );
}

/**
 * Retrieves an order by its identifier.
 */
export async function GET(
  request: NextRequest,
  context: AdminOrderRouteContext,
): Promise<NextResponse> {
  return handleOrderRequest(request, context);
}

/**
 * Updates an order status or cancels a pending order.
 */
export async function PATCH(
  request: NextRequest,
  context: AdminOrderRouteContext,
): Promise<NextResponse> {
  return handleOrderRequest(request, context);
}
