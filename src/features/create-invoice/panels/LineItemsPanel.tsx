import { Plus, Receipt, Trash2 } from "lucide-react";
import Panel from "../components/Panel";
import { inputBase } from "../components/formStyles";
import type { LineItem } from "../types/createInvoice.types";
import { numberInput } from "../hooks/useCreateInvoiceForm";
import { formatMoneyAED } from "../hooks/useCreateInvoiceForm";
import { useProductCodeLookup } from "../../products/hooks/useProductCodeLookup";

type Props = {
  items: LineItem[];
  onTypeProductCodeSuffix: (id: string, suffix: string) => void;
  onAddLine: () => void;
  onRemoveLine: (id: string) => void;
  onUpdateLine: (id: string, patch: Partial<LineItem>) => void;
  subtotal: number;
};

export default function LineItemsPanel({
  items,
  onTypeProductCodeSuffix,
  onAddLine,
  onRemoveLine,
  onUpdateLine,
  subtotal,
}: Props) {
  const { codePrefix, getCodeSuffix, normalizeCodeSuffix } = useProductCodeLookup();

  return (
    <Panel>
      <div className="flex items-center justify-between gap-4 mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center">
            <Receipt className="text-white/70" size={18} />
          </div>
          <div>
            <div className="text-lg font-semibold text-white">Line Items</div>
            <div className="text-sm text-white/50">Add items, SKU, discounts, and VAT. Totals update instantly.</div>
          </div>
        </div>

        <button
          onClick={onAddLine}
          className="flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white px-4 py-2 rounded-xl text-sm transition"
        >
          <Plus size={18} />
          Add Item
        </button>
      </div>

      <div className="border border-white/5 rounded-2xl overflow-hidden">
        <div className="grid grid-cols-12 gap-3 px-4 py-3 bg-black/30 text-xs text-white/60">
          <div className="col-span-2">Product Code</div>
          <div className="col-span-4">Product Name</div>
          <div className="col-span-1 text-right">Qty</div>
          <div className="col-span-2 text-right">Unit (AED)</div>
          <div className="col-span-1 text-right">Disc %</div>
          <div className="col-span-1 text-right">VAT %</div>
          <div className="col-span-1"></div>
        </div>

        <div className="divide-y divide-white/5">
          {items.map((line) => (
            <div key={line.id} className="grid grid-cols-12 gap-3 px-4 py-3 items-center">
              <div className="col-span-2">
                <div className="relative flex items-center">
                  <span className="absolute left-4 text-sm text-white/70 select-none">{codePrefix}</span>
                  <input
                    value={getCodeSuffix(line.sku)}
                    onChange={(e) => onTypeProductCodeSuffix(line.id, normalizeCodeSuffix(e.target.value))}
                    className={inputBase + " pl-12"}
                    placeholder="Type code"
                    autoComplete="off"
                  />
                </div>
              </div>

              <div className="col-span-4">
                <input
                  value={line.description}
                  className={inputBase}
                  placeholder="Auto-filled"
                  readOnly
                />
              </div>

              <div className="col-span-1">
                <input
                  value={String(line.quantity)}
                  onChange={(e) => onUpdateLine(line.id, { quantity: numberInput(e.target.value, 0, 1_000_000) })}
                  className={inputBase + " text-right"}
                  inputMode="numeric"
                />
              </div>

              <div className="col-span-2">
                <input
                  value={String(line.unitPrice)}
                  onChange={(e) => onUpdateLine(line.id, { unitPrice: numberInput(e.target.value, 0, 1_000_000_000) })}
                  className={inputBase + " text-right"}
                  inputMode="decimal"
                />
              </div>

              <div className="col-span-1">
                <input
                  value={String(line.discountRate)}
                  onChange={(e) => onUpdateLine(line.id, { discountRate: numberInput(e.target.value, 0, 100) })}
                  className={inputBase + " text-right"}
                  inputMode="decimal"
                />
              </div>

              <div className="col-span-1">
                <input
                  value={String(line.taxRate)}
                  onChange={(e) => onUpdateLine(line.id, { taxRate: numberInput(e.target.value, 0, 100) })}
                  className={inputBase + " text-right"}
                  inputMode="decimal"
                />
              </div>

              <div className="col-span-1 flex items-center justify-end">
                <button
                  onClick={() => onRemoveLine(line.id)}
                  className={
                    "w-10 h-10 rounded-xl border border-white/5 flex items-center justify-center transition " +
                    (items.length <= 1 ? "opacity-40 cursor-not-allowed" : "bg-[#1F1F1F] hover:bg-[#2A2A2A]")
                  }
                  disabled={items.length <= 1}
                  aria-label="Remove line item"
                >
                  <Trash2 size={18} className="text-white/70" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="px-4 py-4 bg-black/20 flex items-center justify-between">
          <div className="text-sm text-white/50">Tip: keep VAT at 5% for UAE unless the item is exempt.</div>
          <div className="text-sm text-white/80 font-medium">Subtotal: {formatMoneyAED(subtotal)}</div>
        </div>
      </div>
    </Panel>
  );
}
