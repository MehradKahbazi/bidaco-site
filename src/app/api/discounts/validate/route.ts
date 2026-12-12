import { NextRequest, NextResponse } from "next/server";

import {
  isSameOriginRequest,
  proxyAuthenticatedUserRequest,
} from "@/lib/api/auth-bff";

/**
 * Validates a coupon against the authenticated customer's cart.
 *
 * Required backend authentication: authenticated customer.
 *
 * @param request - Incoming coupon validation request.
 * @returns Backend-calculated coupon preview or validation error.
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

  return proxyAuthenticatedUserRequest(request, "/discounts/validate");
}
