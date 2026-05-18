export interface StockItem {
  id: string
  productCode: string
  productName: string
  category: string
  available: number
  reserved: number
  price: number
  threshold: number
}