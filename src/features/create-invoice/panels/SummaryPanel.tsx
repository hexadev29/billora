import Panel from "../components/Panel";
import { formatMoneyAED, numberInput } from "../hooks/useCreateInvoiceForm";
import { inputBase, labelBase } from "../components/formStyles";
import type { InvoiceTotals } from "../types/createInvoice.types";

type Props = {
  currency: string;
  totals: InvoiceTotals;
  invoiceDiscountRate: number;
  onInvoiceDiscountRateChange: (value: number) => void;
  shippingFee: number;
  onShippingFeeChange: (value: number) => void;
};

export default function SummaryPanel({
  currency,
  totals,
  invoiceDiscountRate,
  onInvoiceDiscountRateChange,
  shippingFee,
  onShippingFeeChange,
}: Props) {
  return (
    <Panel>
      <div className="flex items-center justify-between mb-4">
        <div className="text-lg font-semibold text-white">Summary</div>
        <div className="text-sm text-white/50">{currency}</div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <div className="text-white/60">Subtotal</div>
          <div className="text-white/80 font-medium">{formatMoneyAED(totals.subtotal)}</div>
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="text-white/60">Line Discounts</div>
          <div className="text-white/80 font-medium">- {formatMoneyAED(totals.lineDiscountTotal)}</div>
        </div>

        <div className="border-t border-white/5 pt-3">
          <div className="flex items-center justify-between text-sm mb-3">
            <div className="text-white/60">Invoice Discount</div>
            <div className="text-white/80 font-medium">- {formatMoneyAED(totals.invoiceDiscount)}</div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <div className={labelBase}>Discount %</div>
              <input
                value={String(invoiceDiscountRate)}
                onChange={(e) => onInvoiceDiscountRateChange(numberInput(e.target.value, 0, 100))}
                className={inputBase + " text-right"}
                inputMode="decimal"
              />
            </div>

            <div className="space-y-2">
              <div className={labelBase}>Shipping (AED)</div>
              <input
                value={String(shippingFee)}
                onChange={(e) => onShippingFeeChange(numberInput(e.target.value, 0, 1_000_000_000))}
                className={inputBase + " text-right"}
                inputMode="decimal"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="text-white/60">VAT Total</div>
          <div className="text-white/80 font-medium">{formatMoneyAED(totals.taxTotal)}</div>
        </div>

        <div className="border-t border-white/5 pt-4 flex items-center justify-between">
          <div className="text-white/70 font-semibold">Total</div>
          <div className="text-white font-bold text-xl">{formatMoneyAED(totals.total)}</div>
        </div>
      </div>
    </Panel>
  );
}
