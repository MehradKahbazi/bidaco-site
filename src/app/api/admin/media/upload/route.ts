import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

const API_BASE_URL = process.env.API_BASE_URL;
const AUTH_COOKIE_NAME = "bidaco_access_token";

/**
 * Proxies an authenticated media upload to the backend without converting
 * the multipart request body into text.
 *
 * The browser sends the file to this same-origin route. The route forwards
 * the multipart body and the HttpOnly access token to the backend.
 *
 * @param request - Incoming multipart upload request.
 * @returns The backend media response and its original HTTP status.
 */
export async function POST(request: NextRequest): Promise<NextResponse> {
  if (request.headers.get("origin") !== request.nextUrl.origin) {
    return NextResponse.json(
      { success: false, message: "درخواست نامعتبر است" },
      { status: 403 },
    );
  }

  if (!API_BASE_URL) {
    return NextResponse.json(
      { success: false, message: "API_BASE_URL تنظیم نشده است" },
      { status: 500 },
    );
  }

  const cookieStore = await cookies();
  const accessToken = cookieStore.get(AUTH_COOKIE_NAME)?.value;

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

    const response = await fetch(`${API_BASE_URL}/admin/media/upload`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: formData,
      cache: "no-store",
    });

    const responseData = await response.json().catch(() => null);

    const nextResponse = NextResponse.json(responseData, {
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
      { success: false, message: "آپلود فایل با خطا مواجه شد" },
      { status: 502 },
    );
  }
}
