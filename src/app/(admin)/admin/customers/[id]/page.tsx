import { notFound } from "next/navigation";

import CustomerDetails from "@/features/admin/customers/components/CustomerDetails";
import { requireAdmin } from "@/lib/auth/server";

/**
 * Defines the dynamic administrative customer page parameters.
 */
type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

/**
 * Renders the administrative details page for one customer.
 *
 * @param props - Next.js page properties.
 * @returns Customer details page.
 */
export default async function CustomerDetailsPage({ params }: PageProps) {
  await requireAdmin();

  const { id } = await params;
  const customerId = Number(id);

  if (!Number.isSafeInteger(customerId) || customerId <= 0) {
    notFound();
  }

  return <CustomerDetails customerId={customerId} />;
}
