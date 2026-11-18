import { NextRequest, NextResponse } from "next/server";

import { authenticate, isSameOriginRequest } from "@/lib/api/auth-bff";

/**
 * Verifies an OTP code and completes authentication.
 *
 * When verification succeeds, the backend returns an access token.
 * The token is stored in an HttpOnly cookie by the shared authenticate helper.
 *
 * @param request Incoming OTP verification request.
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

    return authenticate("/auth/otp/verify", body);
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
