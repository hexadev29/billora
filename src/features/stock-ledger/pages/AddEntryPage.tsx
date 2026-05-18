import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRightLeft,
  CheckCircle2,
  ClipboardList,
  FileText,
  Package,
  Plus,
  RefreshCw,
  Trash2,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import type { MovementType } from "../../types/ledger.type";
import FilterSelect from "../components/FilterSelect";
import { useAddStockLedgerEntry } from "../hooks/useAddStockLedgerEntry";

const inputBase =
  "w-full bg-[#171717] border border-white/5 rounded-xl px-4 h-11 text-sm text-white outline-none placeholder:text-white/40 focus:border-white/15";

const labelBase = "text-sm text-white/70 font-medium";

function Panel({ title, subtitle, icon, children }: { title: string; subtitle?: string; icon: React.ReactNode; children: React.ReactNode }) {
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

export default function AddEntryPage() {
  const navigate = useNavigate();
  const {
    banner,
    isSaving,
    movementType,
    date,
    store,
    fromStore,
    toStore,
    reference,
    note,
    codePrefix,
    movementTypeOptions,
    storeSelectOptions,
    resolvedLines,
    validLineCount,
    totalAbsQuantity,
    previewEntries,
    canSave,
    setDate,
    setStore,
    setFromStore,
    setToStore,
    setReference,
    setNote,
    updateLine,
    addLine,
    removeLine,
    typeProductCodeSuffix,
    normalizeCodeSuffix,
    getCodeSuffix,
    onMovementChange,
    regenerateReference,
    onSave,
  } = useAddStockLedgerEntry();

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-white">Add Entry</h1>
          <p className="text-[#878787] font-semibold mt-1">Create a stock movement by product code with live preview and transfer support</p>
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
            to="/app/stock-ledger"
            className="flex items-center gap-2 bg-[#1F1F1F] hover:bg-[#2A2A2A] border border-white/5 px-4 py-2 rounded-xl text-base transition-all"
          >
            <ClipboardList size={18} />
            Ledger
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
            {isSaving ? "Saving..." : "Save Entry"}
          </button>
        </div>
      </div>

      {banner && (
        <div
          className={
            "rounded-2xl px-5 py-4 border " +
            (banner.type === "success"
              ? "bg-emerald-500/10 border-emerald-500/20"
              : "bg-red-500/10 border-red-500/20")
          }
        >
          <div
            className={
              "text-sm " +
              (banner.type === "success" ? "text-emerald-100" : "text-red-200")
            }
          >
            {banner.text}
          </div>
        </div>
      )}


      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <Panel
            title="Movement"
            subtitle="Choose movement type and date"
            icon={
              movementType === "stock_in" ? (
                <TrendingUp className="text-white/70" size={18} />
              ) : movementType === "stock_out" ? (
                <TrendingDown className="text-white/70" size={18} />
              ) : (
                <ArrowRightLeft className="text-white/70" size={18} />
              )
            }
          >
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <div className={labelBase}>Movement Type</div>
                <FilterSelect value={movementType} onChange={(value) => onMovementChange(value as MovementType)} options={movementTypeOptions} className="w-full" placeholder="Select movement" />
              </div>

              <div className="space-y-2">
                <div className={labelBase}>Date</div>
                <input value={date} onChange={(e) => setDate(e.target.value)} type="date" className={inputBase + " scheme-dark"} />
              </div>

              <div className="space-y-2">
                <div className={labelBase}>Reference</div>
                <div className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <FileText className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={18} />
                    <input value={reference} onChange={(e) => setReference(e.target.value)} className={inputBase + " pl-11"} placeholder="Invoice / PO / Transfer" />
                  </div>
                  <button
                    type="button"
                    onClick={regenerateReference}
                    className="w-11 h-11 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 flex items-center justify-center"
                    aria-label="Regenerate reference"
                  >
                    <RefreshCw size={18} className="text-white/70" />
                  </button>
                </div>
              </div>

              {movementType !== "transfer" ? (
                <div className="space-y-2 col-span-2">
                  <div className={labelBase}>Store</div>
                  <FilterSelect value={store} onChange={(value) => setStore(value as "dubai_main" | "abu_dhabi" | "sharjah")} options={storeSelectOptions} className="w-full" placeholder="Select store" />
                </div>
              ) : (
                <>
                  <div className="space-y-2">
                    <div className={labelBase}>From Store</div>
                    <FilterSelect value={fromStore} onChange={(value) => setFromStore(value as "dubai_main" | "abu_dhabi" | "sharjah")} options={storeSelectOptions} className="w-full" placeholder="Select source store" />
                  </div>
                  <div className="space-y-2">
                    <div className={labelBase}>To Store</div>
                    <FilterSelect value={toStore} onChange={(value) => setToStore(value as "dubai_main" | "abu_dhabi" | "sharjah")} options={storeSelectOptions} className="w-full" placeholder="Select destination store" />
                    {fromStore === toStore ? <div className="text-xs text-white/40">Choose different stores for transfer.</div> : null}
                  </div>
                </>
              )}

              <div className="space-y-2 col-span-3">
                <div className={labelBase}>Products</div>

                <div className="border border-white/5 rounded-2xl overflow-hidden">
                  <div className="grid grid-cols-12 gap-3 px-4 py-3 bg-black/30 text-xs text-white/60">
                    <div className="col-span-2">Product Code</div>
                    <div className="col-span-5">Product Name</div>
                    <div className="col-span-3 text-right">Quantity</div>
                    <div className="col-span-2"></div>
                  </div>

                  <div className="divide-y divide-white/5">
                    {resolvedLines.map((l) => (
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

                        <div className="col-span-5">
                          <input
                            value={l.product?.name ?? ""}
                            className={inputBase}
                            placeholder="Resolved from product code"
                            readOnly
                          />
                        </div>

                        <div className="col-span-3">
                          <div className="relative">
                            <Package className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={18} />
                            <input
                              value={l.quantityRaw}
                              onChange={(e) => updateLine(l.id, { quantityRaw: e.target.value.replace(/[^0-9]/g, "") })}
                              onBlur={() => updateLine(l.id, { quantityRaw: l.quantityRaw.trim() ? l.quantityRaw : "0" })}
                              className={inputBase + " pl-11 text-right"}
                              inputMode="numeric"
                              placeholder="0"
                            />
                          </div>
                        </div>

                        <div className="col-span-2 flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => removeLine(l.id)}
                            className={
                              "w-10 h-10 rounded-xl border border-white/5 flex items-center justify-center transition " +
                              (resolvedLines.length <= 1 ? "opacity-40 cursor-not-allowed" : "bg-[#1F1F1F] hover:bg-[#2A2A2A]")
                            }
                            disabled={resolvedLines.length <= 1}
                            aria-label="Remove product line"
                          >
                            <Trash2 size={18} className="text-white/70" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="px-4 py-4 bg-black/20 flex items-center justify-between">
                    <div className="text-xs text-white/50">
                      {movementType === "stock_out"
                        ? "Stock out lines are stored as negative quantities."
                        : movementType === "transfer"
                          ? "Transfer creates two ledger rows per product (out + in)."
                          : "Stock in lines are stored as positive quantities."}
                    </div>
                    <button
                      type="button"
                      onClick={addLine}
                      className="flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white px-4 h-11 rounded-xl text-sm transition"
                    >
                      <Plus size={18} />
                      Add Product
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-2 col-span-3">
                <div className={labelBase}>Note (optional)</div>
                <input value={note} onChange={(e) => setNote(e.target.value)} className={inputBase} placeholder="Short note for internal context" />
              </div>
            </div>
          </Panel>
        </div>

        <div className="space-y-6">
          <div className="sticky top-8 space-y-6">
            <div className="bg-[#141414] border border-white/5 rounded-2xl p-5">
              <div className="text-lg font-semibold text-white">Live Preview</div>
              <div className="text-sm text-white/50 mt-1">What will be written into the ledger</div>

              <div className="mt-5 space-y-3">
                {previewEntries.length === 0 ? (
                  <div className="bg-black/20 border border-white/5 rounded-2xl px-5 py-4 text-sm text-white/60">
                    Complete the form to see preview.
                  </div>
                ) : (
                  previewEntries.map((p, idx) => (
                    <div key={idx} className="bg-black/20 border border-white/5 rounded-2xl px-5 py-4">
                      <div className="flex items-center justify-between">
                        <div className="text-white font-semibold truncate">{p.label}</div>
                        <div
                          className={
                            "px-3 py-1 rounded-full text-xs border " +
                            (p.qty >= 0 ? "bg-white/10 border-white/10 text-white" : "bg-black/20 border-white/5 text-white/70")
                          }
                        >
                          {p.qty >= 0 ? `+${p.qty}` : p.qty}
                        </div>
                      </div>
                      <div className="text-sm text-white/50 mt-1">{p.store} | {p.type.replace("_", " ")}</div>
                      <div className="text-xs text-white/40 mt-2 truncate">{p.ref}</div>
                    </div>
                  ))
                )}
              </div>

              <div className="mt-5 text-xs text-white/40">Preview generated from current form values.</div>
            </div>

            <div className="bg-[#141414] border border-white/5 rounded-2xl p-5">
              <div className="text-lg font-semibold text-white">Checks</div>
              <div className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <div className="text-white/60">Products</div>
                  <div className={resolvedLines.length > 0 ? "text-white" : "text-white/40"}>{resolvedLines.length}</div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-white/60">Valid lines</div>
                  <div className={validLineCount > 0 ? "text-white" : "text-white/40"}>{validLineCount > 0 ? validLineCount : "0"}</div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-white/60">Total Qty</div>
                  <div className={totalAbsQuantity > 0 ? "text-white" : "text-white/40"}>{totalAbsQuantity}</div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-white/60">Reference</div>
                  <div className={reference.trim() ? "text-white" : "text-white/40"}>{reference.trim() ? "OK" : "Missing"}</div>
                </div>
                {movementType === "transfer" ? (
                  <div className="flex items-center justify-between">
                    <div className="text-white/60">Stores valid</div>
                    <div className={fromStore !== toStore ? "text-white" : "text-white/40"}>{fromStore !== toStore ? "Yes" : "No"}</div>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
