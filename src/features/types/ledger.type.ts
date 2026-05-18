export type MovementType =
  | "stock_in"
  | "stock_out"
  | "transfer";

export interface LedgerEntry {
  id: string;
  date: string;
  productCode: string;
  productName: string;
  movementType: MovementType;
  quantity: number;
  reference: string;
  store: string;
}