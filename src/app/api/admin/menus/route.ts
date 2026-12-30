import { NextRequest, NextResponse } from "next/server";

import {
  isSameOriginRequest,
  proxyAuthenticatedUserRequest,
} from "@/lib/api/auth-bff";

/**
 * Creates a forbidden response for requests that do not originate
 * from the current application.
 *
 * @returns A JSON response with HTTP 403.
 */
function forbiddenResponse(): NextResponse {
  return NextResponse.json(
    {
      success: false,
      message: "درخواست نامعتبر است",
    },
    { status: 403 },
  );
}

/**
 * Proxies menu collection requests to the authenticated backend.
 *
 * @param request - Incoming request from the administrative interface.
 * @returns The backend response with its original status.
 */
export async function GET(request: NextRequest): Promise<NextResponse> {
  return proxyAuthenticatedUserRequest(
    request,
    `/admin/menus${request.nextUrl.search}`,
  );
}

/**
 * Proxies menu creation requests after validating the request origin.
 *
 * @param request - Incoming menu creation request.
 * @returns The backend response with its original status.
 */
export async function POST(request: NextRequest): Promise<NextResponse> {
  if (!isSameOriginRequest(request)) {
    return forbiddenResponse();
  }

  return proxyAuthenticatedUserRequest(request, "/admin/menus");
}
