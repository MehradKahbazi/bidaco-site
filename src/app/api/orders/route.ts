import { NextRequest, NextResponse } from "next/server";

import {
  isSameOriginRequest,
  proxyAuthenticatedUserRequest,
} from "@/lib/api/auth-bff";

/**
 * Retrieves the authenticated customer's paginated orders.
 *
 * @param request Incoming listing request.
 * @returns Backend response with its original HTTP status.
 */
export async function GET(request: NextRequest): Promise<NextResponse> {
  return proxyAuthenticatedUserRequest(
    request,
    `/orders${request.nextUrl.search}`,
  );
}

/**
 * Creates an online order from the authenticated customer's cart.
 *
 * @remarks
 * The request body contains the delivery address, optional customer note,
 * and checkout idempotency key. Authentication is forwarded server-side.
 *
 * @param request Incoming order creation request.
 * @returns Created order or an existing order for the same idempotency key.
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

  return proxyAuthenticatedUserRequest(request, "/orders");
}
