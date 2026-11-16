import { notFound } from "next/navigation";
import OrderDetails from "@/features/admin/orders/components/OrderDetails";
import { mockOrders } from "@/features/admin/orders/data/orders.mock";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function AdminOrderDetailsPage({ params }: PageProps) {
  const { id } = await params;
  const order = mockOrders.find((item) => item.id === id);

  if (!order) {
    notFound();
  }

  return <OrderDetails order={order} />;
}
