import { NextRequest, NextResponse } from "next/server";

import {
  isSameOriginRequest,
  proxyAuthenticatedUserRequest,
} from "@/lib/api/auth-bff";

/**
 * Defines dynamic cart item route parameters.
 */
type CartItemRouteContext = {
  params: Promise<{
    id: string;
  }>;
};

/**
 * Validates a cart item identifier.
 *
 * @param value - Raw route parameter.
 * @returns Positive integer identifier or null.
 */
function parseCartItemId(value: string): number | null {
  const id = Number(value);

  if (!Number.isSafeInteger(id) || id <= 0) {
    return null;
  }

  return id;
}

/**
 * Updates the quantity of a cart item.
 *
 * @param request - Incoming quantity update request.
 * @param context - Dynamic route parameters.
 * @returns Updated cart response.
 */
export async function PATCH(
  request: NextRequest,
  context: CartItemRouteContext,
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

  const { id } = await context.params;
  const itemId = parseCartItemId(id);

  if (itemId === null) {
    return NextResponse.json(
      {
        success: false,
        message: "شناسه آیتم سبد خرید معتبر نیست",
      },
      { status: 400 },
    );
  }

  return proxyAuthenticatedUserRequest(request, `/cart/items/${itemId}`);
}

/**
 * Removes one item from the authenticated customer's cart.
 *
 * @param request - Incoming item deletion request.
 * @param context - Dynamic route parameters.
 * @returns Updated cart response.
 */
export async function DELETE(
  request: NextRequest,
  context: CartItemRouteContext,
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

  const { id } = await context.params;
  const itemId = parseCartItemId(id);

  if (itemId === null) {
    return NextResponse.json(
      {
        success: false,
        message: "شناسه آیتم سبد خرید معتبر نیست",
      },
      { status: 400 },
    );
  }

  return proxyAuthenticatedUserRequest(request, `/cart/items/${itemId}`);
}
