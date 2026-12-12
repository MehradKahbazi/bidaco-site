import { NextRequest, NextResponse } from "next/server";

import {
  isSameOriginRequest,
  proxyAuthenticatedUserRequest,
} from "@/lib/api/auth-bff";

/**
 * Defines dynamic shipping method route parameters.
 */
type ShippingMethodRouteContext = {
  params: Promise<{
    id: string;
  }>;
};

/**
 * Validates a shipping method identifier.
 *
 * @param value - Raw route parameter.
 * @returns A positive integer or null when invalid.
 */
function parseShippingMethodId(value: string): number | null {
  const id = Number(value);

  if (!Number.isSafeInteger(id) || id <= 0) {
    return null;
  }

  return id;
}

/**
 * Retrieves one administrative shipping method.
 *
 * Required backend permission: shipping.read.
 *
 * @param request - Incoming request.
 * @param context - Dynamic route parameters.
 * @returns Shipping method details or validation error.
 */
export async function GET(
  request: NextRequest,
  context: ShippingMethodRouteContext,
): Promise<NextResponse> {
  const { id: rawId } = await context.params;
  const shippingMethodId = parseShippingMethodId(rawId);

  if (shippingMethodId === null) {
    return NextResponse.json(
      {
        success: false,
        message: "شناسه روش ارسال معتبر نیست",
      },
      { status: 400 },
    );
  }

  return proxyAuthenticatedUserRequest(
    request,
    `/admin/shipping-methods/${shippingMethodId}`,
  );
}

/**
 * Updates an administrative shipping method.
 *
 * Required backend permission: shipping.update.
 *
 * @param request - Incoming update request.
 * @param context - Dynamic route parameters.
 * @returns Updated shipping method or validation error.
 */
export async function PATCH(
  request: NextRequest,
  context: ShippingMethodRouteContext,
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

  const { id: rawId } = await context.params;
  const shippingMethodId = parseShippingMethodId(rawId);

  if (shippingMethodId === null) {
    return NextResponse.json(
      {
        success: false,
        message: "شناسه روش ارسال معتبر نیست",
      },
      { status: 400 },
    );
  }

  return proxyAuthenticatedUserRequest(
    request,
    `/admin/shipping-methods/${shippingMethodId}`,
  );
}

/**
 * Soft-deletes a shipping method.
 *
 * Required backend permission: shipping.delete.
 *
 * @param request - Incoming deletion request.
 * @param context - Dynamic route parameters.
 * @returns Deletion confirmation or backend dependency error.
 */
export async function DELETE(
  request: NextRequest,
  context: ShippingMethodRouteContext,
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

  const { id: rawId } = await context.params;
  const shippingMethodId = parseShippingMethodId(rawId);

  if (shippingMethodId === null) {
    return NextResponse.json(
      {
        success: false,
        message: "شناسه روش ارسال معتبر نیست",
      },
      { status: 400 },
    );
  }

  return proxyAuthenticatedUserRequest(
    request,
    `/admin/shipping-methods/${shippingMethodId}`,
  );
}
