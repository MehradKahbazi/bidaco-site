import { NextRequest, NextResponse } from "next/server";

import { proxyAuthenticatedUserRequest } from "@/lib/api/auth-bff";

/**
 * Catalog resources that the product form is allowed to read.
 *
 * This allowlist prevents the catch-all route from becoming an unrestricted
 * proxy to arbitrary administrative backend endpoints.
 */
const ALLOWED_CATALOG_RESOURCES = new Set([
  "categories",
  "brands",
  "warehouses",
  "attributes",
]);

/**
 * Defines the dynamic path parameters for catalog requests.
 *
 * @property path - URL segments following /api/admin/catalog/.
 */
type CatalogRouteContext = {
  params: Promise<{
    path: string[];
  }>;
};

/**
 * Retrieves an administrative catalog resource for product-form selectors.
 *
 * Supported resources:
 * - categories
 * - brands
 * - warehouses
 * - attributes
 *
 * The backend remains responsible for authentication, permissions,
 * soft-delete filtering, and data validation.
 *
 * @param request - Incoming storefront API request.
 * @param context - Dynamic resource path.
 * @returns Backend response with its original HTTP status.
 */
export async function GET(
  request: NextRequest,
  context: CatalogRouteContext,
): Promise<NextResponse> {
  const { path } = await context.params;

  if (!Array.isArray(path) || path.length === 0) {
    return NextResponse.json(
      {
        success: false,
        message: "مسیر درخواست معتبر نیست",
      },
      { status: 400 },
    );
  }

  const [resource, ...nestedSegments] = path;

  if (!ALLOWED_CATALOG_RESOURCES.has(resource)) {
    return NextResponse.json(
      {
        success: false,
        message: "دسترسی به این منبع مجاز نیست",
      },
      { status: 404 },
    );
  }

  /**
   * The product form currently needs collection-level GET endpoints only.
   * Nested paths are rejected to keep this proxy deliberately narrow.
   */
  if (nestedSegments.length > 0) {
    return NextResponse.json(
      {
        success: false,
        message: "مسیر درخواست پشتیبانی نمی‌شود",
      },
      { status: 404 },
    );
  }

  const query = request.nextUrl.search;

  return proxyAuthenticatedUserRequest(request, `/admin/${resource}${query}`);
}
