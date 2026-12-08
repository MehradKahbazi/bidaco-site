import { NextRequest, NextResponse } from "next/server";

import { proxyAuthenticatedUserRequest } from "@/lib/api/auth-bff";

/**
 * Retrieves active shipping methods for the authenticated customer.
 *
 * @param request - Incoming Storefront request.
 * @returns Backend response with its original HTTP status.
 */
export async function GET(request: NextRequest): Promise<NextResponse> {
  return proxyAuthenticatedUserRequest(request, "/orders/shipping-methods");
}
