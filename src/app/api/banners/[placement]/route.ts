import { NextRequest, NextResponse } from "next/server";

import { proxyPublicRequest } from "@/lib/api/auth-bff";

/**
 * Defines the dynamic route parameters for public banner requests.
 */
type PublicBannerRouteContext = {
  params: Promise<{
    placement: string;
  }>;
};

/**
 * Lists the placements exposed by the public banner API.
 */
const ALLOWED_PLACEMENTS = ["hero", "middle", "bottom", "sidebar"] as const;

/**
 * Retrieves publicly visible banners for a supported placement.
 *
 * @param request - Incoming storefront request.
 * @param context - Dynamic placement route parameters.
 * @returns Public banners or a validation response.
 */
export async function GET(
  request: NextRequest,
  context: PublicBannerRouteContext,
): Promise<NextResponse> {
  const { placement } = await context.params;

  if (
    !ALLOWED_PLACEMENTS.includes(
      placement as (typeof ALLOWED_PLACEMENTS)[number],
    )
  ) {
    return NextResponse.json(
      {
        success: false,
        message: "جایگاه بنر معتبر نیست",
      },
      { status: 404 },
    );
  }

  return proxyPublicRequest(
    request,
    `/banners/${placement}${request.nextUrl.search}`,
  );
}
