import { NextRequest, NextResponse } from "next/server";

import {
  isSameOriginRequest,
  proxyAuthenticatedUserRequest,
} from "@/lib/api/auth-bff";

/**
 * Retrieves the authenticated customer's shopping cart.
 *
 * @param request - Incoming cart request.
 * @returns The customer's cart and summary.
 */
export async function GET(request: NextRequest): Promise<NextResponse> {
  return proxyAuthenticatedUserRequest(request, "/cart");
}

/**
 * Removes all items from the authenticated customer's shopping cart.
 *
 * @param request - Incoming clear-cart request.
 * @returns Empty cart response.
 */
export async function DELETE(request: NextRequest): Promise<NextResponse> {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json(
      {
        success: false,
        message: "درخواست نامعتبر است",
      },
      { status: 403 },
    );
  }

  return proxyAuthenticatedUserRequest(request, "/cart");
}
