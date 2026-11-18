import { NextRequest, NextResponse } from "next/server";

import {
  isSameOriginRequest,
  proxyAuthenticatedUserRequest,
} from "@/lib/api/auth-bff";

/**
 * Represents the dynamic route parameters for setting a default address.
 */
type DefaultAddressRouteContext = {
  params: Promise<{
    id: string;
  }>;
};

/**
 * Validates and normalizes an address ID from the route parameters.
 *
 * @param id - Raw address ID from the URL.
 * @returns A positive integer address ID, or null when invalid.
 */
function parseAddressId(id: string): number | null {
  const addressId = Number(id);

  if (!Number.isSafeInteger(addressId) || addressId <= 0) {
    return null;
  }

  return addressId;
}

/**
 * Sets an address as the default address for the authenticated user.
 *
 * @remarks
 * The request must originate from the same application origin.
 *
 * @param request - Incoming default address request.
 * @param context - Dynamic route context containing the address ID.
 * @returns The backend default address response.
 */
export async function PATCH(
  request: NextRequest,
  context: DefaultAddressRouteContext,
) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json(
      {
        success: false,
        message: "درخواست نامعتبر است",
      },
      { status: 403 },
    );
  }

  const { id } = await context.params;
  const addressId = parseAddressId(id);

  if (addressId === null) {
    return NextResponse.json(
      {
        success: false,
        message: "شناسه آدرس معتبر نیست",
      },
      { status: 400 },
    );
  }

  return proxyAuthenticatedUserRequest(
    request,
    `/users/me/addresses/${addressId}/default`,
  );
}
