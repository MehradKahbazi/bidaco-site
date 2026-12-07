import { NextRequest, NextResponse } from "next/server";

import { proxyAuthenticatedUserRequest } from "@/lib/api/auth-bff";

/**
 * Route parameters for a customer order request.
 */
interface CustomerOrderRouteContext {
  /** Dynamic order identifier. */
  params: Promise<{
    orderId: string;
  }>;
}

/**
 * Retrieves one order belonging to the authenticated customer.
 *
 * @param request - Incoming request.
 * @param context - Dynamic route parameters.
 * @returns Backend order response with its original HTTP status.
 */
export async function GET(
  request: NextRequest,
  context: CustomerOrderRouteContext,
): Promise<NextResponse> {
  const { orderId } = await context.params;
  const parsedOrderId = Number(orderId);

  if (!Number.isSafeInteger(parsedOrderId) || parsedOrderId <= 0) {
    return NextResponse.json(
      {
        success: false,
        message: "شناسه سفارش معتبر نیست",
      },
      { status: 400 },
    );
  }

  return proxyAuthenticatedUserRequest(request, `/orders/${parsedOrderId}`);
}
