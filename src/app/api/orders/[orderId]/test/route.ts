import { NextRequest, NextResponse } from "next/server";

import {
  isSameOriginRequest,
  proxyAuthenticatedUserRequest,
} from "@/lib/api/auth-bff";

/**
 * Defines the dynamic route parameters for test payment processing.
 */
type TestPaymentRouteContext = {
  params: Promise<{
    orderId: string;
  }>;
};

/**
 * Validates and normalizes an order identifier from the route parameters.
 *
 * @param value - Raw order identifier from the URL.
 * @returns A positive integer order ID, or null when invalid.
 */
function parseOrderId(value: string): number | null {
  const orderId = Number(value);

  if (!Number.isSafeInteger(orderId) || orderId <= 0) {
    return null;
  }

  return orderId;
}

/**
 * Processes a test gateway payment for an authenticated customer's order.
 *
 * @remarks
 * The request must originate from the same application origin.
 * Authentication is handled server-side through the HttpOnly cookie.
 * Order ownership and payment eligibility are validated by the backend.
 *
 * @param request - Incoming test payment request.
 * @param context - Dynamic route context containing the order identifier.
 * @returns Backend payment result with its original HTTP status.
 */
export async function POST(
  request: NextRequest,
  context: TestPaymentRouteContext,
): Promise<NextResponse> {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json(
      {
        success: false,
        message: "درخواست نامعتبر است",
      },
      { status: 403 },
    );
  }

  const { orderId: rawOrderId } = await context.params;
  const orderId = parseOrderId(rawOrderId);

  if (orderId === null) {
    return NextResponse.json(
      {
        success: false,
        message: "شناسه سفارش معتبر نیست",
      },
      { status: 400 },
    );
  }

  return proxyAuthenticatedUserRequest(
    request,
    `/payments/orders/${orderId}/test`,
  );
}
