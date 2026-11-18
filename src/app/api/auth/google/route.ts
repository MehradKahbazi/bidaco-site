import { NextRequest, NextResponse } from "next/server";

import { authenticate, isSameOriginRequest } from "@/lib/api/auth-bff";

/**
 * Handles Google authentication.
 *
 * The Google credential is forwarded to the NestJS backend for
 * verification. The backend issues the application's access token.
 *
 * @param request Incoming Google authentication request.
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

    return authenticate("/auth/google", body);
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
