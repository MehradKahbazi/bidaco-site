import { NextRequest, NextResponse } from "next/server";

import {
  isSameOriginRequest,
  proxyAuthenticatedUserRequest,
} from "@/lib/api/auth-bff";

/**
 * Retrieves all administrative categories.
 *
 * Required backend permission: categories.read.
 *
 * @param request - Incoming category listing request.
 * @returns Backend response with its original HTTP status.
 */
export async function GET(request: NextRequest): Promise<NextResponse> {
  const query = request.nextUrl.search;

  return proxyAuthenticatedUserRequest(request, `/admin/categories${query}`);
}

/**
 * Creates a category through the authenticated backend API.
 *
 * Required backend permission: categories.create.
 *
 * @param request - Incoming category creation request.
 * @returns Created category or backend validation error.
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

  return proxyAuthenticatedUserRequest(request, "/admin/categories");
}
