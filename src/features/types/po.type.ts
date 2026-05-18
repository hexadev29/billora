export interface PurchaseOrder {
  id: string;
  poNumber: string;
  supplier: string;
  products: string[];
  items: number;
  total: number;
  expected: string;
  status: "pending" | "received";
}