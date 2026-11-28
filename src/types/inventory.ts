/** Stage 2 Future Production Inventory Models */
export interface InventoryRecord {
  id: string;
  productId: string;
  variantId: string;
  sku: string;
  totalStock: number;
  reservedStock: number;
  availableStock: number;
  lowStockThreshold: number;
  updatedAt: string;
}

export interface StockAdjustment {
  id: string;
  inventoryId: string;
  delta: number;
  reason: 'restock' | 'sale' | 'return' | 'damaged' | 'manual_audit';
  actorAdminId: string;
  note?: string;
  createdAt: string;
}

export interface InventoryMovement {
  id: string;
  variantId: string;
  sku: string;
  previousStock: number;
  newStock: number;
  referenceType: 'order' | 'adjustment' | 'reservation';
  referenceId: string;
  createdAt: string;
}
