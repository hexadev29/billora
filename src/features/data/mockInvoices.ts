import { type Invoice } from "../types/invoices.type";

export const mockInvoices: Invoice[] = [
  {
    id: "1",
    invoiceNo: "INV-2024-001",
    customer: "Al Futtaim Trading",
    total: 15420,
    date: "2024-12-05",
    store: "Dubai Main",
    status: "paid",
  },
  {
    id: "2",
    invoiceNo: "INV-2024-002",
    customer: "Emirates Glass LLC",
    total: 8750,
    date: "2024-12-05",
    store: "Dubai Main",
    status: "pending",
  },
  {
    id: "3",
    invoiceNo: "INV-2024-003",
    customer: "Dubai Steel Works",
    total: 23100,
    date: "2024-12-04",
    store: "Dubai Main",
    status: "paid",
  },
];