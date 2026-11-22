import type { AdminProductStatus } from "../types/product.types";

/**
 * Persian labels for the publication states supported by the backend.
 */
const STATUS_LABELS: Record<AdminProductStatus, string> = {
  ACTIVE: "فعال",
  DRAFT: "پیش‌نویس",
  INACTIVE: "غیرفعال",
};

/**
 * Tailwind classes associated with each backend publication state.
 */
const STATUS_STYLES: Record<AdminProductStatus, string> = {
  ACTIVE: "bg-green-50 text-green-700",
  DRAFT: "bg-amber-50 text-amber-700",
  INACTIVE: "bg-gray-100 text-gray-600",
};

/**
 * Displays a product publication status.
 *
 * @param props - Backend product status.
 * @returns Styled status badge.
 */
export default function ProductStatusBadge({
  status,
}: {
  status: AdminProductStatus;
}) {
  return (
    <span
      className={`rounded-lg px-2.5 py-1.5 text-xs font-medium ${STATUS_STYLES[status]}`}
    >
      {STATUS_LABELS[status]}
    </span>
  );
}
