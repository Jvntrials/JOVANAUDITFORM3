
export interface InventoryItem {
  id: string;
  purchaseId?: string;
  item: string;
  quantity: number;
  costPerUnit: number;
  date?: string;
}

export interface Purchase {
  id: string;
  item: string;
  quantity: number;
  cost: number;
  date?: string;
}

export interface Sale {
  id: string;
  item: string;
  quantity: number;
  revenue: number;
  date?: string;
}

export interface Expense {
  name: string;
  amount: number;
}

export interface Analysis {
  totalPurchases: number;
  totalSales: number;
  inventoryValue: number;
  rent: number;
  otherExpenses: number;
  costOfGoodsPurchased: number;
  grossProfit: number;
  netProfit: number;
}

export interface AppData {
  inventory: InventoryItem[];
  purchases: Purchase[];
  sales: Sale[];
  rent: number;
  otherExpenses: Expense[];
}
