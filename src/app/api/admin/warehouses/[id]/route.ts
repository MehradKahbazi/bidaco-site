import { NextRequest, NextResponse } from "next/server";

import {
  isSameOriginRequest,
  proxyAuthenticatedUserRequest,
} from "@/lib/api/auth-bff";

/**
 * Defines dynamic warehouse route parameters.
 */
type WarehouseRouteContext = {
  params: Promise<{
    id: string;
  }>;
};

/**
 * Validates a warehouse identifier.
 *
 * @param value - Raw route parameter.
 * @returns A positive integer or null when invalid.
 */
function parseWarehouseId(value: string): number | null {
  const id = Number(value);

  if (!Number.isSafeInteger(id) || id <= 0) {
    return null;
  }

  return id;
}

/**
 * Retrieves one administrative warehouse.
 *
 * Required backend permission: warehouses.read.
 */
export async function GET(
  request: NextRequest,
  context: WarehouseRouteContext,
): Promise<NextResponse> {
  const { id: rawId } = await context.params;
  const warehouseId = parseWarehouseId(rawId);

  if (warehouseId === null) {
    return NextResponse.json(
      {
        success: false,
        message: "شناسه انبار معتبر نیست",
      },
      { status: 400 },
    );
  }

  return proxyAuthenticatedUserRequest(
    request,
    `/admin/warehouses/${warehouseId}`,
  );
}

/**
 * Updates an administrative warehouse.
 *
 * Required backend permission: warehouses.update.
 */
export async function PATCH(
  request: NextRequest,
  context: WarehouseRouteContext,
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
  const warehouseId = parseWarehouseId(rawId);

  if (warehouseId === null) {
    return NextResponse.json(
      {
        success: false,
        message: "شناسه انبار معتبر نیست",
      },
      { status: 400 },
    );
  }

  return proxyAuthenticatedUserRequest(
    request,
    `/admin/warehouses/${warehouseId}`,
  );
}

/**
 * Soft-deletes an unused warehouse.
 *
 * Required backend permission: warehouses.delete.
 */
export async function DELETE(
  request: NextRequest,
  context: WarehouseRouteContext,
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
  const warehouseId = parseWarehouseId(rawId);

  if (warehouseId === null) {
    return NextResponse.json(
      {
        success: false,
        message: "شناسه انبار معتبر نیست",
      },
      { status: 400 },
    );
  }

  return proxyAuthenticatedUserRequest(
    request,
    `/admin/warehouses/${warehouseId}`,
  );
}
