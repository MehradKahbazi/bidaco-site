import { NextRequest, NextResponse } from "next/server";

import {
  isSameOriginRequest,
  proxyAuthenticatedUserRequest,
} from "@/lib/api/auth-bff";

/**
 * Defines the dynamic route parameters for an administrative category.
 */
type CategoryRouteContext = {
  params: Promise<{
    id: string;
  }>;
};

/**
 * Validates a category identifier from the URL.
 *
 * @param value - Raw route parameter.
 * @returns A positive integer or null when invalid.
 */
function parseCategoryId(value: string): number | null {
  const id = Number(value);

  if (!Number.isSafeInteger(id) || id <= 0) {
    return null;
  }

  return id;
}

/**
 * Retrieves one administrative category.
 *
 * Required backend permission: categories.read.
 */
export async function GET(
  request: NextRequest,
  context: CategoryRouteContext,
): Promise<NextResponse> {
  const { id: rawId } = await context.params;
  const categoryId = parseCategoryId(rawId);

  if (categoryId === null) {
    return NextResponse.json(
      {
        success: false,
        message: "شناسه دسته‌بندی معتبر نیست",
      },
      { status: 400 },
    );
  }

  return proxyAuthenticatedUserRequest(
    request,
    `/admin/categories/${categoryId}`,
  );
}

/**
 * Updates an administrative category.
 *
 * Required backend permission: categories.update.
 */
export async function PATCH(
  request: NextRequest,
  context: CategoryRouteContext,
): Promise<NextResponse> {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json(
      {
        success: false,
        message: "درخواست نامعتبر است",
      },
      { status: 403 },
    );
  }

  const { id: rawId } = await context.params;
  const categoryId = parseCategoryId(rawId);

  if (categoryId === null) {
    return NextResponse.json(
      {
        success: false,
        message: "شناسه دسته‌بندی معتبر نیست",
      },
      { status: 400 },
    );
  }

  return proxyAuthenticatedUserRequest(
    request,
    `/admin/categories/${categoryId}`,
  );
}

/**
 * Soft-deletes an administrative category.
 *
 * Required backend permission: categories.delete.
 * The backend enforces child-category and product dependency rules.
 */
export async function DELETE(
  request: NextRequest,
  context: CategoryRouteContext,
): Promise<NextResponse> {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json(
      {
        success: false,
        message: "درخواست نامعتبر است",
      },
      { status: 403 },
    );
  }

  const { id: rawId } = await context.params;
  const categoryId = parseCategoryId(rawId);

  if (categoryId === null) {
    return NextResponse.json(
      {
        success: false,
        message: "شناسه دسته‌بندی معتبر نیست",
      },
      { status: 400 },
    );
  }

  return proxyAuthenticatedUserRequest(
    request,
    `/admin/categories/${categoryId}`,
  );
}
