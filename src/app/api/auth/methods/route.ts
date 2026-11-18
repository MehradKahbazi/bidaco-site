import { NextRequest, NextResponse } from "next/server";

import { proxyPublicAuthRequest } from "@/lib/api/auth-bff";

/**
 * Returns the authentication methods enabled by the backend.
 *
 * This endpoint is public because login and registration pages need
 * to retrieve authentication configuration before the user signs in.
 *
 * @param request Incoming authentication methods request.
 * @returns Backend authentication methods response.
 */
export async function GET(request: NextRequest): Promise<NextResponse> {
  return proxyPublicAuthRequest(request, "/auth/methods");
}
