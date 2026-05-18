import { type ReactNode, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  FileText,
  Plus,
  RefreshCw,
  ShoppingCart,
  Trash2,
  Truck,
  Warehouse,
} from "lucide-react";
import { useCreatePurchaseOrderForm } from "../hooks/useCreatePurchaseOrderForm";
import SelectInput from "../components/SelectInput";
import { useProductCodeLookup } from "../../products/hooks/useProductCodeLookup";

const inputBase =
  "w-full bg-[#171717] border border-white/5 rounded-xl px-4 h-11 text-sm text-white outline-none placeholder:text-white/40 focus:border-white/15";

const labelBase = "text-sm text-white/70 font-medium";

function Panel({ title, subtitle, icon, children }: { title: string; subtitle?: string; icon: ReactNode; children: ReactNode }) {
  return (
    <div className="bg-[#141414] border border-white/5 rounded-2xl p-5">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center">{icon}</div>
        <div>
          <div className="text-lg font-semibold text-white">{title}</div>
          {subtitle ? <div className="text-sm text-white/50">{subtitle}</div> : null}
        </div>
      </div>
      {children}
    </div>
  );
}

function moneyAED(value: number) {
  const safe = Number.isFinite(value) ? value : 0;
  return `AED ${safe.toLocaleString("en-AE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export default function CreatePurchaseOrderPage() {
  const navigate = useNavigate();
  const { codePrefix, getCodeSuffix, normalizeCodeSuffix } = useProductCodeLookup();
  const {
    supplierOptions,
    banner,
    isSaving,
    poNumber,
    setPoNumber,
    regeneratePONumber,
    status,
    setStatus,
    supplier,
    setSupplier,
    createdDate,
    setCreatedDate,
    expectedDate,
    setExpectedDate,
    deliverToStore,
    setDeliverToStore,
    paymentTerms,
    setPaymentTerms,
    note,
    setNote,
    shippingFee,
    setShippingFee,
    vatRate,
    setVatRate,
    computed,
    canSave,
    onSave,
    addLine,
    removeLine,
    updateLine,
    typeProductCodeSuffix,
    clampNumber,
  } = useCreatePurchaseOrderForm();

  const statusOptions = useMemo(
    () => [
      { label: "Draft", value: "draft" },
      { label: "Pending", value: "pending" },
      { label: "Received", value: "received" },
    ],
    []
  );

  const supplierSelectOptions = useMemo(
    () => supplierOptions.map((supplierOption) => ({ label: supplierOption, value: supplierOption })),
    [supplierOptions]
  );

  const storeOptions = useMemo(
    () => [
      { label: "Dubai Main", value: "dubai_main" },
      { label: "Abu Dhabi", value: "abu_dhabi" },
      { label: "Sharjah", value: "sharjah" },
    ],
    []
  );

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-white">Create Purchase Order</h1>
          <p className="text-[#878787] font-semibold mt-1">Build a supplier order with multiple items and live totals</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 bg-[#1F1F1F] hover:bg-[#2A2A2A] border border-white/5 px-4 py-2 rounded-xl text-base transition-all"
          >
            <ArrowLeft size={18} />
            Back
          </button>

          <Link
            to="/app/purchase-orders"
            className="flex items-center gap-2 bg-[#1F1F1F] hover:bg-[#2A2A2A] border border-white/5 px-4 py-2 rounded-xl text-base transition-all"
          >
            <ShoppingCart size={18} />
            Purchase Orders
          </Link>

          <button
            onClick={onSave}
            disabled={!canSave}
            className={
              "flex items-center gap-2 px-4 py-2 rounded-xl text-base transition-all " +
              (canSave ? "bg-white/90 text-black hover:bg-white/60" : "bg-white/20 text-white/50 cursor-not-allowed")
            }
          >
            <CheckCircle2 size={18} />
            {isSaving ? "Saving..." : "Create PO"}
          </button>
        </div>
      </div>

      {banner && (
        <div className="bg-[#141414] border border-white/5 rounded-2xl px-5 py-4">
          <div className="text-sm text-white/80">{banner.text}</div>
        </div>
      )}

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <Panel
            title="PO Details"
            subtitle="Numbering, supplier, dates, and status"
            icon={<FileText className="text-white/70" size={18} />}
          >
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <div className={labelBase}>PO Number</div>
                <div className="flex items-center gap-2">
                  <input value={poNumber} onChange={(e) => setPoNumber(e.target.value)} className={inputBase} placeholder="PO-2026-001" />
                  <button
                    type="button"
                    onClick={regeneratePONumber}
                    className="w-11 h-11 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 flex items-center justify-center"
                    aria-label="Regenerate PO number"
                  >
                    <RefreshCw size={18} className="text-white/70" />
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <div className={labelBase}>Status</div>
                <SelectInput value={status} onChange={(value) => setStatus(value as "draft" | "pending" | "received")} options={statusOptions} className="w-full" placeholder="Select status" />
              </div>

              <div className="space-y-2">
                <div className={labelBase}>Supplier</div>
                <SelectInput value={supplier} onChange={setSupplier} options={supplierSelectOptions} className="w-full" placeholder="Select supplier" />
              </div>

              <div className="space-y-2">
                <div className={labelBase}>Created Date</div>
                <input value={createdDate} onChange={(e) => setCreatedDate(e.target.value)} type="date" className={inputBase + " scheme-dark"} />
              </div>

              <div className="space-y-2">
                <div className={labelBase}>Expected Delivery</div>
                <input value={expectedDate} onChange={(e) => setExpectedDate(e.target.value)} type="date" className={inputBase + " scheme-dark"} />
              </div>

              <div className="space-y-2">
                <div className={labelBase}>Payment Terms</div>
                <input value={paymentTerms} onChange={(e) => setPaymentTerms(e.target.value)} className={inputBase} placeholder="Net 14 / Net 30" />
              </div>
            </div>
          </Panel>

          <Panel
            title="Delivery"
            subtitle="Where the supplier should deliver the goods"
            icon={<Truck className="text-white/70" size={18} />}
          >
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2 col-span-2">
                <div className={labelBase}>Deliver To Store</div>
                <SelectInput value={deliverToStore} onChange={setDeliverToStore} options={storeOptions} className="w-full" placeholder="Select store" />
              </div>

              <div className="bg-black/20 border border-white/5 rounded-2xl p-5">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-white/60">Items</div>
                  <Warehouse size={16} className="text-white/40" />
                </div>
                <div className="text-xl font-bold text-white mt-1">{computed.itemsCount}</div>
                <div className="text-xs text-white/40 mt-1">Total units across all lines</div>
              </div>
            </div>
          </Panel>

          <Panel
            title="Line Items"
            subtitle="Add multiple products and quantities for this PO"
            icon={<ShoppingCart className="text-white/70" size={18} />}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="text-sm text-white/50">Tip: Enter a product code to fetch product details and default cost price.</div>
              <button
                type="button"
                onClick={addLine}
                className="flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white px-4 h-11 rounded-xl text-sm transition"
              >
                <Plus size={18} />
                Add Item
              </button>
            </div>

            <div className="border border-white/5 rounded-2xl overflow-hidden">
              <div className="grid grid-cols-12 gap-3 px-4 py-3 bg-black/30 text-xs text-white/60">
                <div className="col-span-2">Product Code</div>
                <div className="col-span-4">Resolved Product</div>
                <div className="col-span-2 text-right">Qty</div>
                <div className="col-span-3 text-right">Unit Cost (AED)</div>
                <div className="col-span-1"></div>
              </div>

              <div className="divide-y divide-white/5">
                {computed.resolved.map((l) => (
                  <div key={l.id} className="grid grid-cols-12 gap-3 px-4 py-3 items-center">
                    <div className="col-span-2">
                      <div className="relative flex items-center">
                        <span className="absolute left-4 text-sm text-white/70 select-none">{codePrefix}</span>
                        <input
                          value={getCodeSuffix(l.productCode)}
                          onChange={(e) => typeProductCodeSuffix(l.id, normalizeCodeSuffix(e.target.value))}
                          className={inputBase + " pl-12"}
                          placeholder="Type product code"
                          autoComplete="off"
                        />
                      </div>
                    </div>

                    <div className="col-span-4">
                      <input
                        value={l.productName}
                        className={inputBase}
                        placeholder="Auto-filled after code lookup"
                        readOnly
                      />
                    </div>

                    <div className="col-span-2">
                      <input
                        value={String(l.quantity)}
                        onChange={(e) => updateLine(l.id, { quantity: clampNumber(Number(e.target.value), 0, 1_000_000) })}
                        className={inputBase + " text-right"}
                        inputMode="numeric"
                      />
                    </div>

                    <div className="col-span-3">
                      <input
                        value={String(l.unitCost)}
                        onChange={(e) => updateLine(l.id, { unitCost: clampNumber(Number(e.target.value), 0, 1_000_000_000) })}
                        className={inputBase + " text-right"}
                        inputMode="decimal"
                      />
                    </div>

                    <div className="col-span-1 flex items-center justify-end">
                      <button
                        type="button"
                        onClick={() => removeLine(l.id)}
                        className={
                          "w-10 h-10 rounded-xl border border-white/5 flex items-center justify-center transition " +
                          (computed.resolved.length <= 1 ? "opacity-40 cursor-not-allowed" : "bg-[#1F1F1F] hover:bg-[#2A2A2A]")
                        }
                        disabled={computed.resolved.length <= 1}
                        aria-label="Remove line"
                      >
                        <Trash2 size={18} className="text-white/70" />
                      </button>
                    </div>

                    <div className="col-span-12 text-xs text-white/40">
                      Line total: <span className="text-white/70">{moneyAED(l.lineTotal)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Panel>

          <Panel
            title="Notes"
            subtitle="Optional notes for supplier or internal tracking"
            icon={<FileText className="text-white/70" size={18} />}
          >
            <div className="space-y-2">
              <div className={labelBase}>Note</div>
              <input value={note} onChange={(e) => setNote(e.target.value)} className={inputBase} placeholder="Optional note" />
            </div>
          </Panel>
        </div>

        <div className="space-y-6">
          <div className="sticky top-8 space-y-6">
            <div className="bg-[#141414] border border-white/5 rounded-2xl p-5">
              <div className="text-lg font-semibold text-white">Summary</div>
              <div className="text-sm text-white/50 mt-1">Totals update instantly</div>

              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <div className="text-white/60">Subtotal</div>
                  <div className="text-white/80 font-medium">{moneyAED(computed.subtotal)}</div>
                </div>

                <div className="border-t border-white/5 pt-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <div className={labelBase}>VAT %</div>
                      <input
                        value={String(vatRate)}
                        onChange={(e) => setVatRate(clampNumber(Number(e.target.value), 0, 100))}
                        className={inputBase + " text-right"}
                        inputMode="decimal"
                      />
                    </div>
                    <div className="space-y-2">
                      <div className={labelBase}>Shipping (AED)</div>
                      <input
                        value={String(shippingFee)}
                        onChange={(e) => setShippingFee(clampNumber(Number(e.target.value), 0, 1_000_000_000))}
                        className={inputBase + " text-right"}
                        inputMode="decimal"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm mt-3">
                    <div className="text-white/60">VAT</div>
                    <div className="text-white/80 font-medium">{moneyAED(computed.vat)}</div>
                  </div>
                </div>

                <div className="border-t border-white/5 pt-4 flex items-center justify-between">
                  <div className="text-white/70 font-semibold">Total</div>
                  <div className="text-white font-bold text-xl">{moneyAED(computed.total)}</div>
                </div>
              </div>
            </div>

            <div className="bg-[#141414] border border-white/5 rounded-2xl p-5">
              <div className="text-lg font-semibold text-white">Checks</div>
              <div className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <div className="text-white/60">Supplier</div>
                  <div className={supplier.trim() ? "text-white" : "text-white/40"}>{supplier.trim() ? "OK" : "Missing"}</div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-white/60">Valid lines</div>
                  <div className={computed.validLineCount > 0 ? "text-white" : "text-white/40"}>{computed.validLineCount}</div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-white/60">Expected date</div>
                  <div className={expectedDate ? "text-white" : "text-white/40"}>{expectedDate || "-"}</div>
                </div>
              </div>
              <div className="mt-5 text-xs text-white/40">Product code lookup now uses the product API.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
