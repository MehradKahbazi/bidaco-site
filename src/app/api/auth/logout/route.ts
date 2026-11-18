import { NextRequest, NextResponse } from "next/server";

import { clearAuthCookie, isSameOriginRequest } from "@/lib/api/auth-bff";

/**
 * Logs out the current user by clearing the authentication cookie.
 *
 * This endpoint does not need to call the backend because the current
 * authentication flow uses stateless JWT access tokens.
 *
 * @param request Incoming logout request.
 * @returns Successful logout response or HTTP 403 for cross-origin requests.
 */
export async function POST(request: NextRequest): Promise<NextResponse> {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json(
      {
        success: false,
        message: "درخواست نامعتبر است.",
      },
      { status: 403 },
    );
  }

  await clearAuthCookie();

  return NextResponse.json({
    success: true,
    data: null,
    meta: null,
  });
}
