import { NextRequest, NextResponse } from "next/server";

import {
  isSameOriginRequest,
  proxyAuthenticatedUserRequest,
} from "@/lib/api/auth-bff";

/**
 * Dynamic route parameters for product relationships.
 */
type ProductRelationsRouteContext = {
  params: Promise<{
    id: string;
  }>;
};

/**
 * Validates a product identifier.
 *
 * @param value Raw product ID from the URL.
 * @returns Positive integer or null.
 */
function parseProductId(value: string): number | null {
  const id = Number(value);

  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

/**
 * Retrieves outgoing relationships for a product.
 *
 * Required permission: products.read.
 */
export async function GET(
  request: NextRequest,
  context: ProductRelationsRouteContext,
): Promise<NextResponse> {
  const { id } = await context.params;
  const productId = parseProductId(id);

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
    `/admin/products/${productId}/relations`,
  );
}

/**
 * Creates a directed relationship for a product.
 *
 * Required permission: products.update.
 */
export async function POST(
  request: NextRequest,
  context: ProductRelationsRouteContext,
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
  const productId = parseProductId(id);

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
    `/admin/products/${productId}/relations`,
  );
}
