import { NextRequest, NextResponse } from "next/server";

import {
  isSameOriginRequest,
  proxyAuthenticatedUserRequest,
} from "@/lib/api/auth-bff";

/**
 * Backend routes corresponding to the catalog resources exposed by the BFF.
 */
const BACKEND_RESOURCE_PATHS: Record<string, string> = {
  categories: "/admin/categories",
  brands: "/admin/brands",
  warehouses: "/admin/warehouses",
  attributes: "/admin/attributes",
};

/**
 * Catalog resources available through the authenticated BFF.
 */
const ALLOWED_CATALOG_RESOURCES = new Set(Object.keys(BACKEND_RESOURCE_PATHS));

/**
 * Defines the dynamic path parameters for catalog requests.
 */
type CatalogRouteContext = {
  params: Promise<{
    path: string[];
  }>;
};

/**
 * Validates paths supported by the catalog proxy.
 *
 * @param path - URL segments following the catalog route.
 * @returns Whether the requested path is allowed.
 */
function isAllowedPath(path: string[]): boolean {
  if (!Array.isArray(path) || path.length === 0) {
    return false;
  }

  const [resource, ...nestedSegments] = path;

  if (!ALLOWED_CATALOG_RESOURCES.has(resource)) {
    return false;
  }

  if (resource !== "attributes") {
    return nestedSegments.length === 0;
  }

  if (nestedSegments.length === 0) {
    return true;
  }

  if (nestedSegments.length === 1 && /^\d+$/.test(nestedSegments[0])) {
    return true;
  }

  if (
    nestedSegments.length === 2 &&
    /^\d+$/.test(nestedSegments[0]) &&
    nestedSegments[1] === "values"
  ) {
    return true;
  }

  return (
    nestedSegments.length === 3 &&
    /^\d+$/.test(nestedSegments[0]) &&
    nestedSegments[1] === "values" &&
    /^\d+$/.test(nestedSegments[2])
  );
}

/**
 * Maps an allowed BFF resource path to its actual backend endpoint.
 *
 * @param path - Validated resource path.
 * @returns Backend endpoint path.
 */
function getBackendPath(path: string[]): string {
  const resource = path[0];

  const backendResourcePath =
    BACKEND_RESOURCE_PATHS[resource as keyof typeof BACKEND_RESOURCE_PATHS];

  return `${backendResourcePath}${path.length > 1 ? `/${path.slice(1).join("/")}` : ""}`;
}

/**
 * Creates a response for requests that do not originate from this application.
 *
 * @returns A forbidden response.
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
 * Proxies an allowed catalog GET request to the backend.
 *
 * @param request - Incoming storefront request.
 * @param context - Dynamic resource path.
 * @returns Backend response with its original HTTP status.
 */
export async function GET(
  request: NextRequest,
  context: CatalogRouteContext,
): Promise<NextResponse> {
  const { path } = await context.params;

  if (!isAllowedPath(path)) {
    return NextResponse.json(
      {
        success: false,
        message: "مسیر درخواست معتبر نیست",
      },
      { status: 404 },
    );
  }

  const query = request.nextUrl.search;

  return proxyAuthenticatedUserRequest(
    request,
    `${getBackendPath(path)}${query}`,
  );
}

/**
 * Proxies allowed catalog POST requests to the backend.
 *
 * POST is supported for creating attributes and selectable values.
 *
 * @param request - Incoming storefront request.
 * @param context - Dynamic resource path.
 * @returns Backend response with its original HTTP status.
 */
export async function POST(
  request: NextRequest,
  context: CatalogRouteContext,
): Promise<NextResponse> {
  if (!isSameOriginRequest(request)) {
    return forbiddenResponse();
  }

  const { path } = await context.params;

  const isAttributeCreation = path.length === 1 && path[0] === "attributes";

  const isAttributeValueCreation =
    path.length === 3 &&
    path[0] === "attributes" &&
    /^\d+$/.test(path[1]) &&
    path[2] === "values";

  if (
    !isAllowedPath(path) ||
    (!isAttributeCreation && !isAttributeValueCreation)
  ) {
    return NextResponse.json(
      {
        success: false,
        message: "مسیر درخواست معتبر نیست",
      },
      { status: 404 },
    );
  }

  return proxyAuthenticatedUserRequest(request, getBackendPath(path));
}

/**
 * Proxies allowed catalog PATCH requests to the backend.
 *
 * PATCH is supported for attributes and their selectable values.
 *
 * @param request - Incoming storefront request.
 * @param context - Dynamic resource path.
 * @returns Backend response with its original HTTP status.
 */
export async function PATCH(
  request: NextRequest,
  context: CatalogRouteContext,
): Promise<NextResponse> {
  if (!isSameOriginRequest(request)) {
    return forbiddenResponse();
  }

  const { path } = await context.params;

  const isAttributeUpdate =
    path.length === 2 && path[0] === "attributes" && /^\d+$/.test(path[1]);

  const isAttributeValueUpdate =
    path.length === 4 &&
    path[0] === "attributes" &&
    /^\d+$/.test(path[1]) &&
    path[2] === "values" &&
    /^\d+$/.test(path[3]);

  if (!isAllowedPath(path) || (!isAttributeUpdate && !isAttributeValueUpdate)) {
    return NextResponse.json(
      {
        success: false,
        message: "مسیر درخواست معتبر نیست",
      },
      { status: 404 },
    );
  }

  return proxyAuthenticatedUserRequest(request, getBackendPath(path));
}

/**
 * Proxies allowed catalog DELETE requests to the backend.
 *
 * DELETE is supported for attributes and their selectable values.
 *
 * @param request - Incoming storefront request.
 * @param context - Dynamic resource path.
 * @returns Backend response with its original HTTP status.
 */
export async function DELETE(
  request: NextRequest,
  context: CatalogRouteContext,
): Promise<NextResponse> {
  if (!isSameOriginRequest(request)) {
    return forbiddenResponse();
  }

  const { path } = await context.params;

  const isAttributeDeletion =
    path.length === 2 && path[0] === "attributes" && /^\d+$/.test(path[1]);

  const isAttributeValueDeletion =
    path.length === 4 &&
    path[0] === "attributes" &&
    /^\d+$/.test(path[1]) &&
    path[2] === "values" &&
    /^\d+$/.test(path[3]);

  if (
    !isAllowedPath(path) ||
    (!isAttributeDeletion && !isAttributeValueDeletion)
  ) {
    return NextResponse.json(
      {
        success: false,
        message: "مسیر درخواست معتبر نیست",
      },
      { status: 404 },
    );
  }

  return proxyAuthenticatedUserRequest(request, getBackendPath(path));
}
