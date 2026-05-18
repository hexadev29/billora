export class UpdatePurchaseOrderLineDto {
  productCode: string;
  productName: string;
  quantity: number;
  unitCost: number;
}

export class UpdatePurchaseOrderDto {
  status?: string;
  supplier?: string;
  storeId?: string;
  createdDate?: string;
  expectedDate?: string;
  paymentTerms?: string;
  note?: string;
  shippingFee?: number;
  vatRate?: number;
  lines?: UpdatePurchaseOrderLineDto[];
}
