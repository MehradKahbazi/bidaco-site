import { NextRequest, NextResponse } from "next/server";

/**
 * Describes the public response returned by the SEO redirect resolver.
 *
 * The backend may return this object directly or wrap it in the standard
 * API response envelope used by the application.
 */
type RedirectResolverResponse = {
  found: boolean;
  toPath?: string;
  statusCode?: number;
};

/**
 * Describes the optional standard API response envelope.
 */
type ApiResponse<T> = {
  data?: T;
};

/**
 * HTTP redirect status codes supported by NextResponse.redirect.
 *
 * The status is validated before it is passed to Next.js so an unexpected
 * backend value cannot cause an invalid redirect response.
 */
const ALLOWED_REDIRECT_STATUS_CODES = new Set([301, 302, 303, 307, 308]);

/**
 * Resolves registered URL redirects before the storefront renders a page.
 *
 * The proxy sends the incoming pathname to the public SEO resolver endpoint.
 * If a redirect exists, it returns a redirect response using the exact
 * status code stored in the backend.
 *
 * The proxy intentionally fails open: if the backend is unavailable or
 * returns an unexpected response, the original request continues to the
 * normal Next.js routing layer. This prevents a temporary API outage from
 * making the entire storefront unavailable.
 *
 * Only GET and HEAD requests are checked. API endpoints, Next.js internals,
 * and common static resources are excluded from redirect resolution.
 *
 * @param request The incoming Next.js request.
 * @returns A redirect response when a valid redirect exists; otherwise,
 *          NextResponse.next() to continue normal request processing.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  /**
   * Redirect resolution is intended for browser page navigation.
   * Do not intercept requests that may carry application data or mutations.
   */
  if (request.method !== "GET" && request.method !== "HEAD") {
    return NextResponse.next();
  }

  /**
   * Skip internal Next.js routes, API routes, and common static resources.
   *
   * The matcher below already excludes most static files. These checks are
   * retained here as an additional safeguard if the matcher changes later.
   */
  if (
    pathname.startsWith("/api/") ||
    pathname.startsWith("/_next/") ||
    pathname === "/favicon.ico" ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml"
  ) {
    return NextResponse.next();
  }

  /**
   * API_BASE_URL must point to the backend API root used by serverApi.
   *
   * For example:
   * https://api.example.com/api/v1
   *
   * It must not be a NEXT_PUBLIC_ variable because this request is performed
   * exclusively on the server.
   */
  const apiBaseUrl = process.env.API_BASE_URL?.replace(/\/+$/, "");

  if (!apiBaseUrl) {
    return NextResponse.next();
  }

  /**
   * Preserve the configured API base path and append the redirect resolver
   * endpoint. URLSearchParams safely encodes the incoming pathname.
   */
  const resolverUrl = new URL(`${apiBaseUrl}/seo/redirects/resolve`);

  resolverUrl.searchParams.set("path", pathname);

  try {
    const response = await fetch(resolverUrl, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.next();
    }

    const result = (await response.json()) as
      | RedirectResolverResponse
      | ApiResponse<RedirectResolverResponse>;

    /**
     * Support both direct controller responses and the standard API
     * response envelope, depending on the backend's global interceptors.
     */
    const redirectResult =
      "data" in result && result.data
        ? result.data
        : (result as RedirectResolverResponse);

    if (!redirectResult.found) {
      return NextResponse.next();
    }

    const { toPath, statusCode } = redirectResult;

    /**
     * Only allow relative internal paths as redirect destinations.
     *
     * This prevents an incorrect or compromised database record from
     * redirecting storefront visitors to an external website.
     */
    if (
      typeof toPath !== "string" ||
      !toPath.startsWith("/") ||
      toPath.startsWith("//") ||
      toPath.includes("\\") ||
      /[\r\n]/.test(toPath)
    ) {
      return NextResponse.next();
    }

    /**
     * Reject unsupported or missing redirect status codes rather than
     * silently changing the intended redirect semantics.
     */
    if (
      typeof statusCode !== "number" ||
      !ALLOWED_REDIRECT_STATUS_CODES.has(statusCode)
    ) {
      return NextResponse.next();
    }

    /**
     * Resolve the destination against the current request origin.
     * The origin check is an additional safeguard against external redirects.
     */
    const destination = new URL(toPath, request.url);

    if (destination.origin !== request.nextUrl.origin) {
      return NextResponse.next();
    }

    return NextResponse.redirect(destination, statusCode);
  } catch {
    /**
     * Fail open when the resolver cannot be reached or its response cannot
     * be parsed. Normal Next.js routing will handle the original request.
     */
    return NextResponse.next();
  }
}

/**
 * Runs the proxy for application routes while excluding Next.js internals
 * and common static files.
 *
 * Routes containing a file extension are excluded to avoid unnecessary
 * backend requests for images, fonts, scripts, stylesheets, and similar
 * resources.
 */
export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\..*).*)",
  ],
};
