import { type LedgerEntry } from "../types/ledger.type";

export const mockLedgerData: LedgerEntry[] = [
  {
    id: "1",
    date: "2024-12-05",
    productCode: "C/SHD-001",
    productName: "Shadal 50mm",
    movementType: "stock_in",
    quantity: 100,
    reference: "Purchase Order #PO-2024-089",
    store: "Dubai Main",
  },
  {
    id: "2",
    date: "2024-12-05",
    productCode: "C/SPG-003",
    productName: "Spigot Glass Mount",
    movementType: "stock_out",
    quantity: -15,
    reference: "Invoice #INV-2024-001",
    store: "Dubai Main",
  },
  {
    id: "3",
    date: "2024-12-04",
    productCode: "C/CLP-001",
    productName: "Glass Clamp D-Shape",
    movementType: "transfer",
    quantity: -30,
    reference: "Transfer to Abu Dhabi",
    store: "Dubai Main",
  },
  {
    id: "4",
    date: "2024-12-04",
    productCode: "C/CLP-001",
    productName: "Glass Clamp D-Shape",
    movementType: "transfer",
    quantity: 30,
    reference: "Transfer from Dubai",
    store: "Abu Dhabi",
  },
];