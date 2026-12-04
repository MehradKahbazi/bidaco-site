import { NextRequest, NextResponse } from "next/server";

import { proxyAuthenticatedUserRequest } from "@/lib/api/auth-bff";

/**
 * Retrieves all administrative bulk order requests.
 *
 * @param request - Incoming listing request.
 * @returns Backend response with its original HTTP status.
 *
 * @remarks
 * The backend enforces authentication and bulk-order-requests.read.
 */
export async function GET(request: NextRequest): Promise<NextResponse> {
  return proxyAuthenticatedUserRequest(
    request,
    `/admin/bulk-order-requests${request.nextUrl.search}`,
  );
}
