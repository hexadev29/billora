export class CreateInvoiceLineDto {
  sku?: string;
  description: string;
  quantity: number;
  unitPrice: number;
  discountRate?: number;
  taxRate?: number;
}

export class CreateInvoiceDto {
  invoiceNo: string;
  status?: string;

  storeId?: string;
  currency?: string;
  issueDate: string;
  dueDate?: string;
  paymentTerms?: string;

  customerName: string;
  customerEmail?: string;
  customerPhone?: string;
  customerTRN?: string;
  billingAddress?: string;

  notes?: string;
  internalNotes?: string;

  shippingFee?: number;
  invoiceDiscountRate?: number;

  lines: CreateInvoiceLineDto[];
}
