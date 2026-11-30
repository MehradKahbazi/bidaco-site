import type {
  InventoryMovement,
  InventoryStock,
} from "../../types/inventory.types";

/**
 * Formats an ISO date string using the Persian locale.
 */
export function formatInventoryDate(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return new Intl.DateTimeFormat("fa-IR", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(date);
}

/**
 * Returns the product name associated with a stock record.
 */
export function getInventoryProductName(stock: InventoryStock): string {
  return stock.variant.product?.name ?? "محصول بدون نام";
}

/**
 * Returns the product name associated with a movement.
 */
export function getMovementProductName(movement: InventoryMovement): string {
  return movement.variant.product?.name ?? "محصول بدون نام";
}
