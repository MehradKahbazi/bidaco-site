import { NextRequest } from "next/server";

import {
  isSameOriginRequest,
  proxyAuthenticatedUserRequest,
} from "@/lib/api/auth-bff";

/**
 * Changes the authenticated customer's password.
 *
 * The access token is forwarded server-side from the HttpOnly cookie.
 * Only same-origin requests are accepted.
 *
 * @param request - Incoming password change request.
 * @returns Backend password change response.
 */
export async function PATCH(request: NextRequest) {
  if (!isSameOriginRequest(request)) {
    return Response.json(
      {
        success: false,
        message: "درخواست نامعتبر است",
      },
      { status: 403 },
    );
  }

  return proxyAuthenticatedUserRequest(request, "/auth/password/change");
}
