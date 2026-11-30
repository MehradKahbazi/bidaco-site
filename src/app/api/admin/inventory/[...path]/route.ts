import { NextRequest, NextResponse } from "next/server";

import {
  isSameOriginRequest,
  proxyAuthenticatedUserRequest,
} from "@/lib/api/auth-bff";

/**
 * Inventory resources exposed through the authenticated BFF.
 */
const ALLOWED_INVENTORY_RESOURCES = new Set([
  "stocks",
  "movements",
  "adjustments",
]);

/**
 * Defines dynamic inventory route parameters.
 */
type InventoryRouteContext = {
  params: Promise<{
    path: string[];
  }>;
};

/**
 * Checks whether the requested inventory resource is supported.
 */
function isAllowedPath(path: string[]): boolean {
  return (
    Array.isArray(path) &&
    path.length === 1 &&
    ALLOWED_INVENTORY_RESOURCES.has(path[0])
  );
}

/**
 * Proxies read-only inventory stock and movement requests.
 */
export async function GET(
  request: NextRequest,
  context: InventoryRouteContext,
): Promise<NextResponse> {
  const { path } = await context.params;

  if (!isAllowedPath(path) || !["stocks", "movements"].includes(path[0])) {
    return NextResponse.json(
      {
        success: false,
        message: "مسیر درخواست معتبر نیست",
      },
      { status: 404 },
    );
  }

  return proxyAuthenticatedUserRequest(
    request,
    `/admin/inventory/${path[0]}${request.nextUrl.search}`,
  );
}

/**
 * Proxies manual inventory adjustment requests.
 *
 * Same-origin validation protects this state-changing BFF route.
 * The backend enforces authentication, inventory.update permission,
 * DTO validation, and transactional inventory rules.
 */
export async function POST(
  request: NextRequest,
  context: InventoryRouteContext,
): Promise<NextResponse> {
  const { path } = await context.params;

  if (!isAllowedPath(path) || path[0] !== "adjustments") {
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

  return proxyAuthenticatedUserRequest(request, "/admin/inventory/adjustments");
}
