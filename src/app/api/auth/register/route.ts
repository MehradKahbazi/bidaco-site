import { NextRequest, NextResponse } from "next/server";

import { authenticate, isSameOriginRequest } from "@/lib/api/auth-bff";

/**
 * Handles customer registration using email and password.
 *
 * The backend is responsible for assigning the default CUSTOMER role.
 * The client must not be trusted to select its own role.
 *
 * @param request Incoming registration request.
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

    return authenticate("/auth/register", body);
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
