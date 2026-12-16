import { notFound } from "next/navigation";

import BulkOrderRequestDetails from "@/features/admin/bulk-order-requests/components/BulkOrderRequestDetails";
import { requireAdminPermission } from "@/lib/auth/permissions";

/**
 * Defines the dynamic route parameters for a bulk order request.
 */
type BulkOrderRequestDetailsPageProps = {
  params: Promise<{
    id: string;
  }>;
};

/**
 * Resolves the public static media directory from the backend URL.
 *
 * @returns Public static media base URL.
 */
function getMediaBaseUrl(): string {
  const apiBaseUrl = process.env.API_BASE_URL;

  if (!apiBaseUrl) {
    return "";
  }

  return new URL("/static/", new URL(apiBaseUrl).origin).toString();
}

/**
 * Renders the administrative bulk order request details page.
 *
 * @param props - Dynamic request route parameters.
 * @returns Request details page or not-found response.
 */
export default async function BulkOrderRequestDetailsPage({
  params,
}: BulkOrderRequestDetailsPageProps) {
  await requireAdminPermission("bulk-order-requests.read");

  const { id } = await params;
  const requestId = Number(id);

  if (!Number.isSafeInteger(requestId) || requestId < 1) {
    notFound();
  }

  return (
    <BulkOrderRequestDetails
      requestId={requestId}
      mediaBaseUrl={getMediaBaseUrl()}
    />
  );
}
