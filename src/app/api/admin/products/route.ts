import { NextRequest, NextResponse } from "next/server";

import {
  isSameOriginRequest,
  proxyAuthenticatedUserRequest,
} from "@/lib/api/auth-bff";

/**
 * Proxies authenticated product listing and creation requests.
 *
 * GET requires the products.read permission.
 * POST requires the products.create permission.
 *
 * Authentication and permission checks are performed by the backend.
 */

/**
 * Retrieves the paginated administrative product listing.
 *
 * Query parameters are forwarded unchanged so the backend DTO remains
 * responsible for validating pagination and filtering options.
 *
 * @param request - Incoming storefront API request.
 * @returns Backend response with its original HTTP status.
 */
export async function GET(request: NextRequest): Promise<NextResponse> {
  const query = request.nextUrl.search;

  return proxyAuthenticatedUserRequest(request, `/admin/products${query}`);
}

/**
 * Creates a product using the backend CreateProductDto contract.
 *
 * The request must originate from the same application origin.
 * The request body is forwarded to the backend, where the global
 * ValidationPipe and products.create permission are enforced.
 *
 * @param request - Incoming product creation request.
 * @returns Created product or backend validation error.
 */
export async function POST(request: NextRequest): Promise<NextResponse> {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json(
      {
        success: false,
        message: "درخواست نامعتبر است",
      },
      { status: 403 },
    );
  }

  return proxyAuthenticatedUserRequest(request, "/admin/products");
}
