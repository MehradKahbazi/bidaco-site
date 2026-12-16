import { notFound } from "next/navigation";

import BulkOrderRequestDetails from "@/features/account/bulk-order-requests/components/BulkOrderRequestDetails";

type Props = {
  params: Promise<{ id: string }>;
};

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

  return <BulkOrderRequestDetails requestId={requestId} />;
}
