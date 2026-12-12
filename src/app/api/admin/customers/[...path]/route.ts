import { NextRequest, NextResponse } from "next/server";

import { proxyAuthenticatedUserRequest } from "@/lib/api/auth-bff";

/**
 * Defines dynamic administrative customer route parameters.
 */
type AdminCustomerRouteContext = {
  params: Promise<{
    path: string[];
  }>;
};

/**
 * Retrieves one customer through the authenticated backend proxy.
 *
 * Only a single positive numeric customer identifier is accepted.
 *
 * @param request - Incoming request.
 * @param context - Dynamic route parameters.
 * @returns Backend response with its original HTTP status.
 */
export async function GET(
  request: NextRequest,
  context: AdminCustomerRouteContext,
): Promise<NextResponse> {
  const { path } = await context.params;

  if (path.length !== 1 || !/^[1-9]\d*$/.test(path[0])) {
    return NextResponse.json(
      {
        success: false,
        message: "شناسه مشتری معتبر نیست",
      },
      { status: 404 },
    );
  }

  return proxyAuthenticatedUserRequest(request, `/admin/customers/${path[0]}`);
}
