import { notFound } from "next/navigation";

import CustomerDetails from "@/features/admin/customers/components/CustomerDetails";
import { mockCustomers } from "@/features/admin/customers/data/customers.mock";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function CustomerDetailsPage({ params }: PageProps) {
  const { id } = await params;

  const customer = mockCustomers.find((item) => item.id === id);

  if (!customer) {
    notFound();
  }

  return <CustomerDetails customer={customer} />;
}
