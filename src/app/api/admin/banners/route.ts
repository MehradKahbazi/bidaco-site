import { NextRequest, NextResponse } from "next/server";

import {
  isSameOriginRequest,
  proxyAuthenticatedUserRequest,
} from "@/lib/api/auth-bff";

/**
 * Creates a forbidden response for requests from an invalid origin.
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
 * Proxies administrative banner collection requests.
 *
 * @param request Incoming request.
 * @returns Backend response with its original status.
 */
export async function GET(request: NextRequest): Promise<NextResponse> {
  return proxyAuthenticatedUserRequest(
    request,
    `/admin/banners${request.nextUrl.search}`,
  );
}

/**
 * Proxies banner creation requests after validating the request origin.
 *
 * @param request Incoming creation request.
 * @returns Backend response with its original status.
 */
export async function POST(request: NextRequest): Promise<NextResponse> {
  if (!isSameOriginRequest(request)) {
    return forbiddenResponse();
  }

  return proxyAuthenticatedUserRequest(request, "/admin/banners");
}
