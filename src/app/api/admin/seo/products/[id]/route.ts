import { NextRequest, NextResponse } from "next/server";

import {
  isSameOriginRequest,
  proxyAuthenticatedUserRequest,
} from "@/lib/api/auth-bff";

type ProductSeoRouteContext = {
  params: Promise<{
    id: string;
  }>;
};

/**
 * Validates a product identifier.
 *
 * @param value - Raw route parameter.
 * @returns A positive integer or null.
 */
function parseProductId(value: string): number | null {
  const id = Number(value);

  if (!Number.isSafeInteger(id) || id <= 0) {
    return null;
  }

  return id;
}

/**
 * Retrieves SEO metadata for an existing product.
 *
 * Required backend permission: seo.read.
 *
 * @param request - Incoming request.
 * @param context - Dynamic route context.
 * @returns Product SEO metadata.
 */
export async function GET(
  request: NextRequest,
  context: ProductSeoRouteContext,
): Promise<NextResponse> {
  const { id: rawId } = await context.params;
  const productId = parseProductId(rawId);

  if (productId === null) {
    return NextResponse.json(
      {
        success: false,
        message: "شناسه محصول معتبر نیست",
      },
      { status: 400 },
    );
  }

  return proxyAuthenticatedUserRequest(
    request,
    `/admin/seo/products/${productId}`,
  );
}

/**
 * Creates or updates product SEO metadata.
 *
 * Required backend permission: seo.update.
 *
 * @param request - Incoming update request.
 * @param context - Dynamic route context.
 * @returns Updated SEO metadata.
 */
export async function PATCH(
  request: NextRequest,
  context: ProductSeoRouteContext,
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
  const productId = parseProductId(rawId);

  if (productId === null) {
    return NextResponse.json(
      {
        success: false,
        message: "شناسه محصول معتبر نیست",
      },
      { status: 400 },
    );
  }

  return proxyAuthenticatedUserRequest(
    request,
    `/admin/seo/products/${productId}`,
  );
}
