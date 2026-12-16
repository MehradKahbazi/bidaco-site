import { notFound } from "next/navigation";

import OrderDetails from "@/features/admin/orders/components/order-details/OrderDetails";
import { requireAdminPermission } from "@/lib/auth/permissions";

/**
 * Defines the dynamic administrative order page parameters.
 */
type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

/**
 * Renders the administrative details page for one order.
 *
 * @param props - Next.js page properties.
 * @returns Order details page.
 */
export default async function AdminOrderDetailsPage({ params }: PageProps) {
  await requireAdminPermission("orders.read");

  const { id } = await params;
  const orderId = Number(id);

  if (!Number.isSafeInteger(orderId) || orderId <= 0) {
    notFound();
  }

  return <OrderDetails orderId={orderId} />;
}
