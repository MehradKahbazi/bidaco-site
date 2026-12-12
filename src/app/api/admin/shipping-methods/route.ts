import { NextRequest, NextResponse } from "next/server";

import {
  isSameOriginRequest,
  proxyAuthenticatedUserRequest,
} from "@/lib/api/auth-bff";

/**
 * Retrieves all administrative shipping methods.
 *
 * Required backend permission: shipping.read.
 *
 * @param request - Incoming shipping method listing request.
 * @returns Backend response with its original HTTP status.
 */
export async function GET(request: NextRequest): Promise<NextResponse> {
  return proxyAuthenticatedUserRequest(request, "/admin/shipping-methods");
}

/**
 * Creates a shipping method through the authenticated backend.
 *
 * Required backend permission: shipping.create.
 *
 * @param request - Incoming shipping method creation request.
 * @returns Created shipping method or backend validation error.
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

  return proxyAuthenticatedUserRequest(request, "/admin/shipping-methods");
}
