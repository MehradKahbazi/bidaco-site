import { NextRequest, NextResponse } from "next/server";

import { proxyAuthenticatedUserRequest } from "@/lib/api/auth-bff";

/** Retrieves bulk order requests belonging to the authenticated customer. */
export async function GET(request: NextRequest): Promise<NextResponse> {
  return proxyAuthenticatedUserRequest(
    request,
    `/bulk-order-requests${request.nextUrl.search}`,
  );
}
