import { NextRequest } from "next/server";

import { proxyAuthenticatedUserRequest } from "@/lib/api/auth-bff";

/**
 * Returns whether the authenticated customer has a password configured.
 *
 * @param request - Incoming request.
 * @returns Password configuration status.
 */
export async function GET(request: NextRequest) {
  return proxyAuthenticatedUserRequest(request, "/auth/password/status");
}
