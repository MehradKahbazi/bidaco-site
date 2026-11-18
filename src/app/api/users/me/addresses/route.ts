import { NextRequest, NextResponse } from "next/server";

import {
  isSameOriginRequest,
  proxyAuthenticatedUserRequest,
} from "@/lib/api/auth-bff";

/**
 * Retrieves the authenticated user's saved addresses.
 *
 * @param request - Incoming address list request.
 * @returns The backend address list response.
 */
export async function GET(request: NextRequest) {
  return proxyAuthenticatedUserRequest(request, "/users/me/addresses");
}

/**
 * Creates a saved address for the authenticated user.
 *
 * @remarks
 * The request must originate from the same application origin.
 *
 * @param request - Incoming address creation request.
 * @returns The backend address creation response.
 */
export async function POST(request: NextRequest) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json(
      {
        success: false,
        message: "درخواست نامعتبر است",
      },
      { status: 403 },
    );
  }

  return proxyAuthenticatedUserRequest(request, "/users/me/addresses");
}
