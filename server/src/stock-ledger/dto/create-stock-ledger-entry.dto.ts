export class CreateStockLedgerEntryLineDto {
  productCode: string;
  quantity: number;
}

export class CreateStockLedgerEntryDto {
  movementType: 'stock_in' | 'stock_out' | 'transfer';
  date: string;
  store?: string;
  fromStore?: string;
  toStore?: string;
  reference?: string;
  note?: string;
  lines: CreateStockLedgerEntryLineDto[];
}
