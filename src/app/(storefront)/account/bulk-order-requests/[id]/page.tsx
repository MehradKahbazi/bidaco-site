import { notFound } from "next/navigation";

import BulkOrderRequestDetails from "@/features/account/bulk-order-requests/components/BulkOrderRequestDetails";

type Props = {
  params: Promise<{ id: string }>;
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
 * Renders a single customer-owned bulk order request.
 *
 * @param props - Dynamic request parameters.
 * @returns Bulk order request details page.
 */
export default async function CustomerBulkOrderRequestDetailsPage({
  params,
}: Props) {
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
