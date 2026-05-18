export type InvoiceStatus = "draft" | "pending" | "paid" | "cancelled";

export type BannerState = null | { type: "success" | "error"; text: string };

export type LineItem = {
  id: string;
  description: string;
  sku: string;
  quantity: number;
  unitPrice: number;
  discountRate: number; // %
  taxRate: number; // %
};

export type InvoiceTotals = {
  subtotal: number;
  lineDiscountTotal: number;
  invoiceDiscount: number;
  taxTotal: number;
  shipping: number;
  total: number;
};
