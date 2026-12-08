import { NextRequest, NextResponse } from "next/server";

import { proxyAuthenticatedUserRequest } from "@/lib/api/auth-bff";

/**
 * Defines dynamic administrative payment route parameters.
 */
type AdminPaymentRouteContext = {
  params: Promise<{
    path: string[];
  }>;
};

/**
 * Validates an administrative payment details route.
 *
 * Only GET requests for a single numeric payment identifier are supported.
 *
 * @param path - Dynamic route segments.
 * @returns Whether the requested route is valid.
 */
function isAllowedPath(path: string[]): boolean {
  return Array.isArray(path) && path.length === 1 && /^[1-9]\d*$/.test(path[0]);
}

/**
 * Retrieves payment details and transaction history.
 *
 * @param request - Incoming request.
 * @param context - Dynamic route parameters.
 * @returns Backend response with its original HTTP status.
 */
export async function GET(
  request: NextRequest,
  context: AdminPaymentRouteContext,
): Promise<NextResponse> {
  const { path } = await context.params;

  if (!isAllowedPath(path)) {
    return NextResponse.json(
      {
        success: false,
        message: "مسیر درخواست معتبر نیست",
      },
      { status: 404 },
    );
  }

  return proxyAuthenticatedUserRequest(request, `/admin/payments/${path[0]}`);
}
