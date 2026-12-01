import { NextRequest, NextResponse } from "next/server";

/**
 * Defines the dynamic path parameters for a public media asset.
 */
type PublicMediaRouteContext = {
  params: Promise<{
    path: string[];
  }>;
};

/**
 * Validates a stored media path and resolves it against the backend origin.
 *
 * Only files inside the managed media directory are accepted.
 *
 * @param segments - Decoded path segments from the route.
 * @returns Absolute backend media URL or null when invalid.
 */
function resolveMediaUrl(segments: string[]): URL | null {
  if (
    segments.length !== 2 ||
    segments[0] !== "media" ||
    !segments[1] ||
    segments[1] === "." ||
    segments[1] === ".." ||
    !/^[a-zA-Z0-9._-]+$/.test(segments[1])
  ) {
    return null;
  }

  const apiBaseUrl = process.env.API_BASE_URL;

  if (!apiBaseUrl) {
    return null;
  }

  try {
    const backendOrigin = new URL(apiBaseUrl).origin;
    const filename = encodeURIComponent(segments[1]);

    return new URL(`/static/media/${filename}`, backendOrigin);
  } catch {
    return null;
  }
}

/**
 * Redirects a same-origin media request to the backend static asset.
 *
 * The backend origin is resolved server-side, so its address does not need
 * to be exposed through a public environment variable.
 *
 * @param _request - Incoming media request.
 * @param context - Dynamic route path.
 * @returns Redirect to the public static media file.
 */
export async function GET(
  _request: NextRequest,
  context: PublicMediaRouteContext,
): Promise<NextResponse> {
  const { path } = await context.params;
  const mediaUrl = resolveMediaUrl(path);

  if (!mediaUrl) {
    return NextResponse.json(
      {
        success: false,
        message: "تصویر موردنظر پیدا نشد",
      },
      { status: 404 },
    );
  }

  const response = NextResponse.redirect(mediaUrl, 307);

  response.headers.set(
    "Cache-Control",
    "public, max-age=3600, stale-while-revalidate=86400",
  );

  return response;
}
