export interface Invoice {
  id: string;
  invoiceNo: string;
  customer: string;
  total: number;
  date: string;
  store: string;
  status: "paid" | "pending" | "overdue";
}