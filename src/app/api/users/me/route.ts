import { NextRequest } from "next/server";

import { isSameOriginRequest, updateCurrentUser } from "@/lib/api/auth-bff";

/**
 * Updates the currently authenticated user's profile.
 *
 * @remarks
 * The request is accepted only from the same origin.
 * Authentication is handled server-side through the HttpOnly cookie.
 *
 * @param request - Incoming profile update request.
 * @returns Updated profile or an appropriate HTTP error response.
 */
export async function PATCH(request: NextRequest) {
  if (!isSameOriginRequest(request)) {
    return Response.json(
      {
        success: false,
        message: "درخواست نامعتبر است",
      },
      { status: 403 },
    );
  }

  try {
    const body: unknown = await request.json();

    if (typeof body !== "object" || body === null || Array.isArray(body)) {
      return Response.json(
        {
          success: false,
          message: "اطلاعات ارسالی معتبر نیست",
        },
        { status: 400 },
      );
    }

    return updateCurrentUser(body);
  } catch {
    return Response.json(
      {
        success: false,
        message: "اطلاعات ارسالی قابل پردازش نیست",
      },
      { status: 400 },
    );
  }
}
