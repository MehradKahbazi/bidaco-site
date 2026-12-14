import type {
  InventoryMovement,
  InventoryStock,
} from "../types/inventory.types";

/**
 * Mock inventory stocks based on the current API response structure.
 */
export const mockInventory: InventoryStock[] = [
  {
    id: 1,
    quantity: 125,
    reservedQuantity: 0,
    availableQuantity: 125,
    createdAt: "2026-10-24T07:00:00.000Z",
    updatedAt: "2026-10-24T07:00:00.000Z",
    variant: {
      id: 1001,
      sku: "PAP-A4-001",
      product: {
        id: 1,
        name: "کاغذ تحریر A4",
        slug: "a4-writing-paper",
      },
    },
    warehouse: {
      id: 1,
      name: "انبار مرکزی",
      code: "MAIN",
      active: true,
    },
  },
  {
    id: 2,
    quantity: 8,
    reservedQuantity: 0,
    availableQuantity: 8,
    createdAt: "2026-10-23T07:00:00.000Z",
    updatedAt: "2026-10-23T07:00:00.000Z",
    variant: {
      id: 1002,
      sku: "PAP-CLR-002",
      product: {
        id: 2,
        name: "کاغذ رنگی A4",
        slug: "a4-colored-paper",
      },
    },
    warehouse: {
      id: 1,
      name: "انبار مرکزی",
      code: "MAIN",
      active: true,
    },
  },
  {
    id: 3,
    quantity: 0,
    reservedQuantity: 0,
    availableQuantity: 0,
    createdAt: "2026-10-22T07:00:00.000Z",
    updatedAt: "2026-10-22T07:00:00.000Z",
    variant: {
      id: 1003,
      sku: "PAP-OFF-003",
      product: {
        id: 3,
        name: "کاغذ اداری A4",
        slug: "a4-office-paper",
      },
    },
    warehouse: {
      id: 1,
      name: "انبار مرکزی",
      code: "MAIN",
      active: true,
    },
  },
];

/**
 * Mock inventory movement history based on the current API response structure.
 */
export const mockInventoryMovements: InventoryMovement[] = [
  {
    id: 1005,
    variantId: 1001,
    warehouseId: 1,
    type: "PURCHASE",
    quantity: 50,
    beforeQuantity: 75,
    afterQuantity: 125,
    referenceType: null,
    referenceId: null,
    reason: "ورود از تأمین‌کننده",
    createdAt: "2026-10-24T10:30:00.000Z",
    updatedAt: "2026-10-24T10:30:00.000Z",
    performedByUserId: null,
    performedBy: null,
    variant: {
      id: 1001,
      sku: "PAP-A4-001",
      product: {
        id: 1,
        name: "کاغذ تحریر A4",
        slug: "a4-writing-paper",
      },
    },
    warehouse: {
      id: 1,
      name: "انبار مرکزی",
      code: "MAIN",
      active: true,
    },
  },
  {
    id: 1004,
    variantId: 1002,
    warehouseId: 1,
    type: "SALE",
    performedBy: null,
    quantity: 12,
    beforeQuantity: 20,
    afterQuantity: 8,
    referenceType: null,
    referenceId: null,
    reason: "خروج بابت سفارش مشتری",
    createdAt: "2026-10-23T14:15:00.000Z",
    updatedAt: "2026-10-23T14:15:00.000Z",
    performedByUserId: null,
    variant: {
      id: 1002,
      sku: "PAP-CLR-002",
      product: {
        id: 2,
        name: "کاغذ رنگی A4",
        slug: "a4-colored-paper",
      },
    },
    warehouse: {
      id: 1,
      name: "انبار مرکزی",
      code: "MAIN",
      active: true,
    },
  },
  {
    id: 1003,
    variantId: 1003,
    warehouseId: 1,
    type: "ADJUSTMENT",
    quantity: 2,
    beforeQuantity: 5,
    afterQuantity: 3,
    referenceType: null,
    referenceId: null,
    performedBy: null,
    reason: "اصلاح موجودی پس از شمارش انبار",
    createdAt: "2026-10-22T16:20:00.000Z",
    updatedAt: "2026-10-22T16:20:00.000Z",
    performedByUserId: null,
    variant: {
      id: 1003,
      sku: "PAP-OFF-003",
      product: {
        id: 3,
        name: "کاغذ اداری A4",
        slug: "a4-office-paper",
      },
    },
    warehouse: {
      id: 1,
      name: "انبار مرکزی",
      code: "MAIN",
      active: true,
    },
  },
];
