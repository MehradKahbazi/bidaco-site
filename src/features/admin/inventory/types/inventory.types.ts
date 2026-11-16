export type InventoryStatus = "in-stock" | "low-stock" | "out-of-stock";

export type InventoryMovementType = "in" | "out" | "adjustment";

export type InventoryItem = {
  productId: string;
  productName: string;
  sku: string;
  category: string;
  stock: number;
  lowStockThreshold: number;
  updatedAt: string;
};

export type InventoryMovement = {
  id: string;
  productId: string;
  productName: string;
  type: InventoryMovementType;
  quantity: number;
  previousStock: number;
  newStock: number;
  note: string;
  createdAt: string;
};
