
import { NextRequest, NextResponse } from "next/server";

import {
  isSameOriginRequest,
  proxyAuthenticatedUserFileRequest,
  proxyAuthenticatedUserRequest,
} from "@/lib/api/auth-bff";

type RouteContext = {
  params: Promise<{ path: string[] }>;
};

/**
 * Validates customer bulk-order API paths before proxying them.
 *
 * @param path - Dynamic route segments.
 * @param method - Incoming HTTP method.
 * @returns Whether the requested operation is supported.
 */
function isAllowedPath(path: string[], method: string): boolean {
  if (method === "GET") {
    return (
      (path.length === 1 && /^[1-9]\d*$/.test(path[0])) ||
      (path.length === 4 &&
        /^[1-9]\d*$/.test(path[0]) &&
        path[1] === "payment-evidence" &&
        /^[1-9]\d*$/.test(path[2]) &&
        path[3] === "receipt")
    );
  }

  return (
    method === "POST" &&
    path.length === 2 &&
    /^[1-9]\d*$/.test(path[0]) &&
    path[1] === "payment-evidence"
  );
}

/**
 * Retrieves one bulk order request or its private payment receipt.
 *
 * @param request - Incoming request.
 * @param context - Dynamic route parameters.
 * @returns Backend response.
 */
export async function GET(
  request: NextRequest,
  context: RouteContext,
): Promise<NextResponse> {
  const { path } = await context.params;

  if (!isAllowedPath(path, "GET")) {
    return NextResponse.json(
      { success: false, message: "مسیر درخواست معتبر نیست" },
      { status: 404 },
    );
  }

  if (path.length === 4) {
    return proxyAuthenticatedUserFileRequest(
      `/bulk-order-requests/${path.join("/")}`,
    );
  }

  return proxyAuthenticatedUserRequest(
    request,
    `/bulk-order-requests/${path.join("/")}${request.nextUrl.search}`,
  );
}

/**
 * Submits payment evidence and its optional receipt image.
 *
 * @param request - Incoming multipart evidence submission.
 * @param context - Dynamic route parameters.
 * @returns Backend response.
 *
 * @remarks
 * Same-origin validation protects this state-changing operation.
 * Backend authentication, ownership, and receipt validation remain authoritative.
 */
export async function POST(
  request: NextRequest,
  context: RouteContext,
): Promise<NextResponse> {
  const { path } = await context.params;

  if (!isAllowedPath(path, "POST")) {
    return NextResponse.json(
      { success: false, message: "مسیر درخواست معتبر نیست" },
      { status: 404 },
    );
  }

  if (!isSameOriginRequest(request)) {
    return NextResponse.json(
      { success: false, message: "درخواست نامعتبر است" },
      { status: 403 },
    );
  }

  return proxyAuthenticatedUserRequest(
    request,
    `/bulk-order-requests/${path.join("/")}`,
  );
}
