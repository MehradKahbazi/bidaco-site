/**
 * Formats a monetary amount returned by the backend.
 *
 * @param amount Decimal amount represented as a string.
 * @returns Formatted amount in toman.
 */
export function formatOrderPrice(amount: string): string {
  const value = Number(amount);

  if (!Number.isFinite(value)) {
    return "—";
  }

  return `${value.toLocaleString("fa-IR")} تومان`;
}

/**
 * Formats an ISO date returned by the backend.
 *
 * @param value ISO date string.
 * @returns Localized date and time or a fallback value.
 */
export function formatOrderDate(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return new Intl.DateTimeFormat("fa-IR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

/**
 * Builds the customer's display name.
 *
 * @param firstName Customer first name.
 * @param lastName Customer last name.
 * @param mobile Customer mobile number.
 * @returns Customer name or a suitable fallback.
 */
export function getOrderCustomerName(
  firstName: string | null,
  lastName: string | null,
  mobile: string | null,
): string {
  const fullName = [firstName, lastName].filter(Boolean).join(" ").trim();

  return fullName || mobile || "مشتری";
}

/**
 * Calculates the total quantity of all order lines.
 *
 * @param items Order line items.
 * @returns Sum of item quantities.
 */
export function getOrderItemQuantity(
  items: Array<{ quantity: number }>,
): number {
  return items.reduce((total, item) => total + item.quantity, 0);
}
