import type {
  InventoryMovement,
  InventoryStock,
} from "../../types/inventory.types";

export type AdjustmentMode = "in" | "out" | "adjustment";

export interface InventoryAdjustmentFormData {
  quantity: number;
  reason: string;
}

export interface InventoryAdjustmentDialogProps {
  stock: InventoryStock;
  mode: AdjustmentMode;
  pending: boolean;
  error?: string;
  onClose: () => void;
  onSubmit: (data: InventoryAdjustmentFormData) => Promise<void>;
}

export interface InventoryPaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

export interface InventoryStockActionsProps {
  stock: InventoryStock;
  onIn: () => void;
  onOut: () => void;
  onAdjust: () => void;
}

export interface InventoryMovementRowProps {
  movement: InventoryMovement;
}
