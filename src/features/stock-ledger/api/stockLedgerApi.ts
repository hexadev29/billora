import api from "@/api/axios";
import type { LedgerEntry, MovementType } from "../../types/ledger.type";

export type CreateStockLedgerEntryRequest = {
  movementType: MovementType;
  date: string;
  store?: string;
  fromStore?: string;
  toStore?: string;
  reference?: string;
  note?: string;
  lines: Array<{
    productCode: string;
    quantity: number;
  }>;
};

type StockLedgerApiItem = {
  id: string;
  date: string;
  productCode: string;
  productName: string;
  movementType: MovementType;
  quantity: number;
  reference: string;
  store: string;
};

export type StockLedgerApiPage = {
  content: StockLedgerApiItem[];
  totalElements: number;
};

export type StockLedgerQuery = {
  q?: string;
  movementType?: MovementType;
  from?: string;
  to?: string;
  page?: number;
  size?: number;
};

function toLedgerEntry(item: StockLedgerApiItem): LedgerEntry {
  return {
    id: item.id,
    date: item.date,
    productCode: item.productCode,
    productName: item.productName,
    movementType: item.movementType,
    quantity: item.quantity,
    reference: item.reference,
    store: item.store,
  };
}

export async function listStockLedger(query: StockLedgerQuery): Promise<{
  entries: LedgerEntry[];
  totalElements: number;
}> {
  const response = await api.get<StockLedgerApiPage>("/stock-ledger", {
    params: {
      q: query.q,
      movementType: query.movementType,
      from: query.from,
      to: query.to,
      page: query.page ?? 0,
      size: query.size ?? 100,
    },
  });

  const content = Array.isArray(response.data?.content) ? response.data.content : [];
  return {
    entries: content.map(toLedgerEntry),
    totalElements: response.data?.totalElements ?? content.length,
  };
}

// Current UI only needs fire-and-forget create behavior; response shaping can be added when the create flow expands.
export async function createStockLedgerEntry(request: CreateStockLedgerEntryRequest) {
  await api.post("/stock-ledger/entries", request);
}

