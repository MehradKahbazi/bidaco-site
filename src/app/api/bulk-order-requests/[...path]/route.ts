import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

import {
  isSameOriginRequest,
  proxyAuthenticatedUserFileRequest,
  proxyAuthenticatedUserRequest,
} from "@/lib/api/auth-bff";

const API_BASE_URL = process.env.API_BASE_URL;
const AUTH_COOKIE_NAME = "bidaco_access_token";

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
    ((path.length === 2 &&
      /^[1-9]\d*$/.test(path[0]) &&
      path[1] === "payment-evidence") ||
      (path.length === 3 &&
        /^[1-9]\d*$/.test(path[0]) &&
        path[1] === "payment-evidence" &&
        path[2] === "receipt"))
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
 * Submits evidence JSON or forwards a customer receipt multipart upload.
 *
 * @param request - Incoming request.
 * @param context - Dynamic route parameters.
 * @returns Backend response.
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

  const isReceiptUpload = path.length === 3 && path[2] === "receipt";

  if (!isReceiptUpload) {
    return proxyAuthenticatedUserRequest(
      request,
      `/bulk-order-requests/${path.join("/")}`,
    );
  }

  if (!API_BASE_URL) {
    return NextResponse.json(
      { success: false, message: "API_BASE_URL تنظیم نشده است" },
      { status: 500 },
    );
  }

  const accessToken = (await cookies()).get(AUTH_COOKIE_NAME)?.value;

  if (!accessToken) {
    return NextResponse.json(
      { success: false, message: "برای انجام این عملیات وارد حساب شوید" },
      { status: 401 },
    );
  }

  try {
    const formData = await request.formData();

    if (!(formData.get("file") instanceof File)) {
      return NextResponse.json(
        { success: false, message: "فایل معتبری انتخاب نشده است" },
        { status: 400 },
      );
    }

    const backendUrl = `${API_BASE_URL.replace(/\/+$/, "")}/bulk-order-requests/${path[0]}/payment-evidence/receipt`;

    const response = await fetch(backendUrl, {
      method: "POST",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: formData,
      cache: "no-store",
    });

    const result = await response.json().catch(() => null);

    const nextResponse = NextResponse.json(result, {
      status: response.status,
    });

    if (response.status === 401) {
      nextResponse.cookies.set(AUTH_COOKIE_NAME, "", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 0,
      });
    }

    return nextResponse;
  } catch {
    return NextResponse.json(
      { success: false, message: "آپلود تصویر رسید با خطا مواجه شد" },
      { status: 502 },
    );
  }
}
