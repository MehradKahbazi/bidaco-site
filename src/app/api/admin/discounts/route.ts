import { NextRequest, NextResponse } from "next/server";

import {
  isSameOriginRequest,
  proxyAuthenticatedUserRequest,
} from "@/lib/api/auth-bff";

/**
 * Retrieves the paginated administrative coupon list.
 *
 * Required backend permission: discounts.read.
 *
 * @param request - Incoming listing request.
 * @returns Backend response with its original HTTP status.
 */
export async function GET(request: NextRequest): Promise<NextResponse> {
  return proxyAuthenticatedUserRequest(
    request,
    `/admin/discounts${request.nextUrl.search}`,
  );
}

/**
 * Creates an administrative coupon.
 *
 * Required backend permission: discounts.create.
 *
 * @param request - Incoming coupon creation request.
 * @returns Created coupon or backend validation error.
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

  return proxyAuthenticatedUserRequest(request, "/admin/discounts");
}
