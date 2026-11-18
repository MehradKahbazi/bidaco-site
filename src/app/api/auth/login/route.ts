import { NextRequest, NextResponse } from "next/server";

import { authenticate, isSameOriginRequest } from "@/lib/api/auth-bff";

/**
 * Handles password-based customer login.
 *
 * Only same-origin requests are accepted to reduce CSRF risk.
 *
 * @param request Incoming login request.
 * @returns Authentication response with the access token stored in an HttpOnly cookie.
 */
export async function POST(request: NextRequest): Promise<NextResponse> {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json(
      {
        success: false,
        message: "درخواست نامعتبر است",
      },
      { status: 403 },
    );
  }

  try {
    const body = await request.json();

    return authenticate("/auth/login", body);
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "اطلاعات درخواست معتبر نیست",
      },
      { status: 400 },
    );
  }
}
