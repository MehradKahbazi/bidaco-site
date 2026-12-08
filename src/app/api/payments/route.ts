import { NextRequest, NextResponse } from "next/server";

import { proxyAuthenticatedUserRequest } from "@/lib/api/auth-bff";

/**
 * Retrieves administrative payment records.
 *
 * Query parameters are forwarded to the backend AdminPaymentsQueryDto.
 *
 * @param request - Incoming payment listing request.
 * @returns Backend response with its original HTTP status.
 */
export async function GET(request: NextRequest): Promise<NextResponse> {
  return proxyAuthenticatedUserRequest(
    request,
    `/admin/payments${request.nextUrl.search}`,
  );
}
