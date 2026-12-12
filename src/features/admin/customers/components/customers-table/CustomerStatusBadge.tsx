import type { AdminCustomerStatus } from "../../types/admin-customer-api.types";

const statusLabels: Record<AdminCustomerStatus, string> = {
  ACTIVE: "فعال",
  BLOCKED: "مسدود",
};

const statusStyles: Record<AdminCustomerStatus, string> = {
  ACTIVE: "bg-green-50 text-green-700",
  BLOCKED: "bg-red-50 text-red-600",
};

/**
 * Displays the customer's account status.
 *
 * @param props - Customer status.
 * @returns Styled status badge.
 */
export default function CustomerStatusBadge({
  status,
}: {
  status: AdminCustomerStatus;
}) {
  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium ${statusStyles[status]}`}
    >
      {statusLabels[status]}
    </span>
  );
}
