import { NextRequest } from "next/server";

import {
  isSameOriginRequest,
  proxyAuthenticatedUserRequest,
} from "@/lib/api/auth-bff";

/**
 * Sets the first password for the authenticated customer.
 *
 * @param request - Incoming password configuration request.
 * @returns Password configuration response.
 */
export async function POST(request: NextRequest) {
  if (!isSameOriginRequest(request)) {
    return Response.json(
      {
        success: false,
        message: "درخواست نامعتبر است",
      },
      { status: 403 },
    );
  }

  return proxyAuthenticatedUserRequest(request, "/auth/password/set");
}
