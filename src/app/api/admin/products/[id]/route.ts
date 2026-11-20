import { NextRequest, NextResponse } from "next/server";

import {
  isSameOriginRequest,
  proxyAuthenticatedUserRequest,
} from "@/lib/api/auth-bff";

/**
 * Defines the dynamic route parameters for an administrative product.
 *
 * Next.js 16 exposes dynamic route parameters as a Promise.
 */
type ProductRouteContext = {
  params: Promise<{
    id: string;
  }>;
};

/**
 * Validates and normalizes a product identifier from the URL.
 *
 * @param value - Raw route parameter.
 * @returns A positive integer or null when the value is invalid.
 */
function parseProductId(value: string): number | null {
  const id = Number(value);

  if (!Number.isSafeInteger(id) || id <= 0) {
    return null;
  }

  return id;
}

/**
 * Retrieves a product with its administrative relations.
 *
 * Required backend permission: products.read.
 *
 * @param _request - Incoming request.
 * @param context - Dynamic route context.
 * @returns Product details or an appropriate error response.
 */
export async function GET(
  _request: NextRequest,
  context: ProductRouteContext,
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
    _request,
    `/admin/products/${productId}`,
  );
}

/**
 * Applies product changes using the backend UpdateProductDto contract.
 *
 * Existing variants are identified by their database IDs. New variants
 * can be submitted without IDs. Collection synchronization and inventory
 * quantity-delta rules are enforced by the backend service.
 *
 * Required backend permission: products.update.
 *
 * @param request - Incoming update request.
 * @param context - Dynamic route context.
 * @returns Updated product or backend validation error.
 */
export async function PATCH(
  request: NextRequest,
  context: ProductRouteContext,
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

  return proxyAuthenticatedUserRequest(request, `/admin/products/${productId}`);
}

/**
 * Soft-deletes a product through the backend.
 *
 * Historical references and inventory records are handled by the backend
 * deletion policy. The browser never receives the access token.
 *
 * Required backend permission: products.delete.
 *
 * @param request - Incoming deletion request.
 * @param context - Dynamic route context.
 * @returns Backend deletion confirmation or an appropriate error response.
 */
export async function DELETE(
  request: NextRequest,
  context: ProductRouteContext,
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

  return proxyAuthenticatedUserRequest(request, `/admin/products/${productId}`);
}
