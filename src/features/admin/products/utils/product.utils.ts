/**
 * Formats an ISO date string for the Persian admin interface.
 *
 * Invalid or missing date values are represented by an em dash.
 *
 * @param value - Date value returned by the backend.
 * @returns Localized date string.
 */
export function formatDate(value: string | null | undefined): string {
  if (!value) {
    return "—";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}
