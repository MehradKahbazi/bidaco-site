import { clientApi } from "@/lib/api/client";

import type { AdminAttribute, ApiEnvelope } from "../types/attribute.types";

/**
 * Retrieves all administrative attributes with their selectable values.
 *
 * The request uses the existing authenticated catalog BFF route.
 *
 * Required backend permission: attributes.read.
 *
 * @returns All attributes ordered by their configured sort order.
 */
export async function getAdminAttributes(): Promise<AdminAttribute[]> {
  const response = await clientApi<ApiEnvelope<AdminAttribute[]>>(
    "/admin/catalog/attributes",
  );

  return response.data;
}
