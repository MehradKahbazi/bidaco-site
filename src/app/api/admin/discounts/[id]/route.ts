import { NextRequest, NextResponse } from "next/server";

import {
  isSameOriginRequest,
  proxyAuthenticatedUserRequest,
} from "@/lib/api/auth-bff";

/**
 * Defines dynamic administrative coupon route parameters.
 */
type AdminDiscountRouteContext = {
  params: Promise<{
    id: string;
  }>;
};

/**
 * Validates an administrative coupon identifier.
 *
 * @param value - Raw route parameter.
 * @returns A positive integer or null when invalid.
 */
function parseCouponId(value: string): number | null {
  if (!/^[1-9]\d*$/.test(value)) {
    return null;
  }

  const id = Number(value);

  return Number.isSafeInteger(id) ? id : null;
}

/**
 * Retrieves one administrative coupon.
 *
 * Required backend permission: discounts.read.
 *
 * @param request - Incoming request.
 * @param context - Dynamic route parameters.
 * @returns Coupon details or validation error.
 */
export async function GET(
  request: NextRequest,
  context: AdminDiscountRouteContext,
): Promise<NextResponse> {
  const { id: rawId } = await context.params;
  const couponId = parseCouponId(rawId);

  if (couponId === null) {
    return NextResponse.json(
      {
        success: false,
        message: "شناسه کد تخفیف معتبر نیست",
      },
      { status: 400 },
    );
  }

  return proxyAuthenticatedUserRequest(request, `/admin/discounts/${couponId}`);
}

/**
 * Updates an administrative coupon.
 *
 * Required backend permission: discounts.update.
 *
 * @param request - Incoming update request.
 * @param context - Dynamic route parameters.
 * @returns Updated coupon or validation error.
 */
export async function PATCH(
  request: NextRequest,
  context: AdminDiscountRouteContext,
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
  const couponId = parseCouponId(rawId);

  if (couponId === null) {
    return NextResponse.json(
      {
        success: false,
        message: "شناسه کد تخفیف معتبر نیست",
      },
      { status: 400 },
    );
  }

  return proxyAuthenticatedUserRequest(request, `/admin/discounts/${couponId}`);
}

/**
 * Soft-deletes an administrative coupon.
 *
 * Required backend permission: discounts.delete.
 *
 * @param request - Incoming deletion request.
 * @param context - Dynamic route parameters.
 * @returns Deletion result or backend dependency error.
 */
export async function DELETE(
  request: NextRequest,
  context: AdminDiscountRouteContext,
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
  const couponId = parseCouponId(rawId);

  if (couponId === null) {
    return NextResponse.json(
      {
        success: false,
        message: "شناسه کد تخفیف معتبر نیست",
      },
      { status: 400 },
    );
  }

  return proxyAuthenticatedUserRequest(request, `/admin/discounts/${couponId}`);
}
