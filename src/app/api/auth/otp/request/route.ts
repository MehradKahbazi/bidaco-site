import { NextRequest, NextResponse } from "next/server";

import {
  isSameOriginRequest,
  proxyPublicAuthRequest,
} from "@/lib/api/auth-bff";

/**
 * Requests an OTP code for the supplied mobile number.
 *
 * The request is forwarded to the backend without creating an
 * authentication cookie. Authentication occurs only after verification.
 *
 * @param request Incoming OTP request.
 * @returns Backend OTP request response.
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

  return proxyPublicAuthRequest(request, "/auth/otp/request");
}
