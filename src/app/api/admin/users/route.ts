import { NextRequest, NextResponse } from "next/server";

import {
  isSameOriginRequest,
  proxyAuthenticatedUserRequest,
} from "@/lib/api/auth-bff";

/**
 * Retrieves all users for administrative user management.
 *
 * Required backend role: ADMIN.
 *
 * @param request Incoming user listing request.
 * @returns Backend response with its original HTTP status.
 */
export async function GET(request: NextRequest): Promise<NextResponse> {
  return proxyAuthenticatedUserRequest(request, "/users");
}

/**
 * Creates a new STAFF account.
 *
 * Required backend role: ADMIN.
 *
 * @param request Incoming staff creation request.
 * @returns Created staff account or backend validation error.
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

  return proxyAuthenticatedUserRequest(request, "/users/staff");
}
