import type { AdminBanner } from "../../types/banner.types";
import { STATUS_LABELS, STATUS_STYLES } from "./banners-table.constants";

/**
 * Displays a banner status using its corresponding label and visual style.
 *
 * @param status - Current computed banner status.
 * @returns A styled status indicator.
 */
export default function BannerStatus({
  status,
}: {
  status: AdminBanner["status"];
}) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${STATUS_STYLES[status]}`}
    >
      {STATUS_LABELS[status]}
    </span>
  );
}
