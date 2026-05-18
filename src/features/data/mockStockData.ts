import { type StockItem } from "../types/stock.type"

export const mockStockData: StockItem[] = [
  {
    id: "1",
    productCode: "C/CLP-001",
    productName: "Glass Clamp D-Shape",
    category: "Clamps",
    available: 156,
    reserved: 30,
    price: 65,
    threshold: 20,
  },
  {
    id: "2",
    productCode: "C/CLP-007",
    productName: "Glass Clamp Square",
    category: "Clamps",
    available: 18,
    reserved: 5,
    price: 58,
    threshold: 25,
  },
  {
    id: "3",
    productCode: "C/HRL-012",
    productName: "Handrail Bracket",
    category: "Handrails",
    available: 5,
    reserved: 2,
    price: 45,
    threshold: 15,
  },
]