import { NextRequest, NextResponse } from "next/server";

import { proxyAuthenticatedUserRequest } from "@/lib/api/auth-bff";

/**
 * Retrieves the paginated administrative customer listing.
 *
 * Query parameters are forwarded unchanged so the backend DTO
 * remains responsible for validating search and filtering options.
 *
 * @param request Incoming storefront API request.
 * @returns Backend response with its original HTTP status.
 */
export async function GET(request: NextRequest): Promise<NextResponse> {
  const query = request.nextUrl.search;

  return proxyAuthenticatedUserRequest(request, `/admin/customers${query}`);
}
