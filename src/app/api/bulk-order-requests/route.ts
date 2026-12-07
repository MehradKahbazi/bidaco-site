import { NextRequest, NextResponse } from "next/server";

import {
  isSameOriginRequest,
  proxyAuthenticatedUserRequest,
} from "@/lib/api/auth-bff";

/**
 * Retrieves bulk order requests belonging to the authenticated customer.
 *
 * @param request Incoming listing request.
 * @returns Backend response with its original HTTP status.
 */
export async function GET(request: NextRequest): Promise<NextResponse> {
  return proxyAuthenticatedUserRequest(
    request,
    `/bulk-order-requests${request.nextUrl.search}`,
  );
}

/**
 * Creates a bulk order request from the customer's selected cart items.
 *
 * @remarks
 * The request body includes variant identifiers, exact cart quantities,
 * optional customer note, and the checkout idempotency key.
 *
 * @param request Incoming bulk order creation request.
 * @returns Created bulk request or an existing request for the same key.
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

  return proxyAuthenticatedUserRequest(request, "/bulk-order-requests");
}
