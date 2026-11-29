import { NextRequest, NextResponse } from "next/server";

import {
  isSameOriginRequest,
  proxyAuthenticatedUserRequest,
} from "@/lib/api/auth-bff";

/**
 * Dynamic route parameters for a product relationship.
 */
type ProductRelationRouteContext = {
  params: Promise<{
    id: string;
    relationId: string;
  }>;
};

/**
 * Validates a positive integer identifier.
 *
 * @param value Raw identifier from the URL.
 * @returns Positive integer or null.
 */
function parseId(value: string): number | null {
  const id = Number(value);

  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

/**
 * Updates an existing product relationship.
 *
 * Required permission: products.update.
 */
export async function PATCH(
  request: NextRequest,
  context: ProductRelationRouteContext,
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

  const { id, relationId } = await context.params;

  const productId = parseId(id);
  const parsedRelationId = parseId(relationId);

  if (productId === null || parsedRelationId === null) {
    return NextResponse.json(
      {
        success: false,
        message: "شناسه محصول یا رابطه معتبر نیست",
      },
      { status: 400 },
    );
  }

  return proxyAuthenticatedUserRequest(
    request,
    `/admin/products/${productId}/relations/${parsedRelationId}`,
  );
}

/**
 * Deletes an existing product relationship.
 *
 * Required permission: products.update.
 */
export async function DELETE(
  request: NextRequest,
  context: ProductRelationRouteContext,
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

  const { id, relationId } = await context.params;

  const productId = parseId(id);
  const parsedRelationId = parseId(relationId);

  if (productId === null || parsedRelationId === null) {
    return NextResponse.json(
      {
        success: false,
        message: "شناسه محصول یا رابطه معتبر نیست",
      },
      { status: 400 },
    );
  }

  return proxyAuthenticatedUserRequest(
    request,
    `/admin/products/${productId}/relations/${parsedRelationId}`,
  );
}
