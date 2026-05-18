import { ArrowLeft, Calendar, FileText, Printer, Receipt, Truck } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import SelectInput from "../components/SelectInput";
import { exportPurchaseOrderPdf } from "../../documents/pdf/exportDocuments";
import { useCompanyBranding } from "../../settings/hooks/useCompanyBranding";
import { usePurchaseOrderDetails } from "../hooks/usePurchaseOrderDetails";

function Panel({
  title,
  subtitle,
  icon,
  children,
}: {
  title: string;
  subtitle?: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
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
  return `AED ${safe.toLocaleString("en-AE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export default function PurchaseOrderDetailsPage() {
  const navigate = useNavigate();
  const { companyName, logoUrl } = useCompanyBranding();
  const {
    banner,
    order,
    isLoading,
    isSaving,
    status,
    setStatus,
    supplier,
    setSupplier,
    createdDate,
    setCreatedDate,
    expectedDate,
    setExpectedDate,
    paymentTerms,
    setPaymentTerms,
    note,
    setNote,
    shippingFee,
    setShippingFee,
    vatRate,
    setVatRate,
    lines,
    updateLine,
    totals,
    savePurchaseOrder,
  } = usePurchaseOrderDetails();

  const statusOptions = [
    { label: "Draft", value: "draft" },
    { label: "Pending", value: "pending" },
    { label: "Received", value: "received" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-white">Purchase Order Details</h1>
          <p className="text-[#878787] font-semibold mt-1">
            Review supplier order details, delivery timing, and item costs.
          </p>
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
            <Receipt size={18} />
            Purchase Orders
          </Link>

          <button
            onClick={() => {
              void savePurchaseOrder();
            }}
            disabled={!order || isSaving}
            className={
              "flex items-center gap-2 px-4 py-2 rounded-xl text-base transition-all " +
              (!order || isSaving
                ? "bg-white/20 text-white/50 cursor-not-allowed"
                : "bg-white/90 text-black hover:bg-white/60")
            }
          >
            <FileText size={18} />
            {isSaving ? "Saving..." : "Save PO"}
          </button>

          <button
            onClick={() => {
              if (!order) return;
              void exportPurchaseOrderPdf(order.poNumber);
            }}
            disabled={!order}
            className="flex items-center gap-2 bg-[#1F1F1F] hover:bg-[#2A2A2A] border border-white/5 px-4 py-2 rounded-xl text-base transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Printer size={18} />
            Download PDF
          </button>
        </div>
      </div>

      {banner ? (
        <div
          className={
            "rounded-2xl px-5 py-4 border " +
            (banner.type === "success"
              ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-100"
              : "bg-red-500/10 border-red-500/20 text-red-200")
          }
        >
          <div className="text-sm">{banner.text}</div>
        </div>
      ) : null}

      {isLoading ? (
        <div className="bg-[#141414] border border-white/5 rounded-2xl p-10 text-center text-white/50">
          Loading purchase order details...
        </div>
      ) : !order ? (
        <div className="bg-[#141414] border border-white/5 rounded-2xl p-10 text-center">
          <div className="text-base font-medium text-white">Purchase order not available</div>
          <div className="mt-2 text-sm text-white/40">
            We could not load the requested purchase order.
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2 space-y-6">
            <Panel
              title="PO Details"
              subtitle="Core order metadata and supplier information"
              icon={<FileText className="text-white/70" size={18} />}
            >
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="space-y-2">
                  <div className="text-white/60">PO Number</div>
                  <div className="text-white font-medium">{order.poNumber}</div>
                </div>
                <div className="space-y-2">
                  <div className="text-white/60">Status</div>
                  <SelectInput value={status} onChange={setStatus} options={statusOptions} />
                </div>
                <div className="space-y-2">
                  <div className="text-white/60">Supplier</div>
                  <input value={supplier} onChange={(e) => setSupplier(e.target.value)} className="w-full bg-[#171717] border border-white/5 rounded-xl px-4 h-11 text-sm text-white outline-none placeholder:text-white/40 focus:border-white/15" />
                </div>
                <div className="space-y-2">
                  <div className="text-white/60">Created Date</div>
                  <input value={createdDate} onChange={(e) => setCreatedDate(e.target.value)} type="date" className="w-full bg-[#171717] border border-white/5 rounded-xl px-4 h-11 text-sm text-white outline-none focus:border-white/15 scheme-dark" />
                </div>
                <div className="space-y-2">
                  <div className="text-white/60">Expected Date</div>
                  <input value={expectedDate} onChange={(e) => setExpectedDate(e.target.value)} type="date" className="w-full bg-[#171717] border border-white/5 rounded-xl px-4 h-11 text-sm text-white outline-none focus:border-white/15 scheme-dark" />
                </div>
                <div className="space-y-2">
                  <div className="text-white/60">Payment Terms</div>
                  <input value={paymentTerms} onChange={(e) => setPaymentTerms(e.target.value)} className="w-full bg-[#171717] border border-white/5 rounded-xl px-4 h-11 text-sm text-white outline-none placeholder:text-white/40 focus:border-white/15" />
                </div>
              </div>
            </Panel>

            <Panel
              title="Delivery"
              subtitle="Destination store and internal order note"
              icon={<Truck className="text-white/70" size={18} />}
            >
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="space-y-2">
                  <div className="text-white/60">Store</div>
                  <div className="text-white font-medium">{order.store?.name || "Not linked"}</div>
                </div>
                <div className="space-y-2">
                  <div className="text-white/60">Store Code</div>
                  <div className="text-white font-medium">{order.store?.code || "-"}</div>
                </div>
                <div className="space-y-2 col-span-2">
                  <div className="text-white/60">Note</div>
                  <textarea value={note} onChange={(e) => setNote(e.target.value)} className="w-full bg-[#171717] border border-white/5 rounded-xl px-4 py-3 text-sm text-white outline-none placeholder:text-white/40 focus:border-white/15 min-h-24" />
                </div>
              </div>
            </Panel>

            <Panel
              title="Line Items"
              subtitle="Products, quantities, and unit costs captured on this PO"
              icon={<Receipt className="text-white/70" size={18} />}
            >
              <div className="border border-white/5 rounded-2xl overflow-hidden">
                <div className="grid grid-cols-12 gap-3 px-4 py-3 bg-black/30 text-xs text-white/60">
                  <div className="col-span-2">Product Code</div>
                  <div className="col-span-4">Product Name</div>
                  <div className="col-span-2 text-right">Qty</div>
                  <div className="col-span-2 text-right">Unit Cost</div>
                  <div className="col-span-2 text-right">Line Total</div>
                </div>

                <div className="divide-y divide-white/5">
                  {lines.map((line) => (
                    <div key={line.id} className="grid grid-cols-12 gap-3 px-4 py-3 items-center text-sm">
                      <div className="col-span-2">
                        <input value={line.productCode} onChange={(e) => updateLine(line.id, { productCode: e.target.value })} className="w-full bg-[#171717] border border-white/5 rounded-xl px-4 h-11 text-sm text-white outline-none placeholder:text-white/40 focus:border-white/15" />
                      </div>
                      <div className="col-span-4">
                        <input value={line.productName} onChange={(e) => updateLine(line.id, { productName: e.target.value })} className="w-full bg-[#171717] border border-white/5 rounded-xl px-4 h-11 text-sm text-white outline-none placeholder:text-white/40 focus:border-white/15" />
                      </div>
                      <div className="col-span-2">
                        <input value={String(line.quantity)} onChange={(e) => updateLine(line.id, { quantity: Number(e.target.value) || 0 })} className="w-full bg-[#171717] border border-white/5 rounded-xl px-4 h-11 text-sm text-white text-right outline-none focus:border-white/15" inputMode="numeric" />
                      </div>
                      <div className="col-span-2">
                        <input value={String(line.unitCost)} onChange={(e) => updateLine(line.id, { unitCost: Number(e.target.value) || 0 })} className="w-full bg-[#171717] border border-white/5 rounded-xl px-4 h-11 text-sm text-white text-right outline-none focus:border-white/15" inputMode="decimal" />
                      </div>
                      <div className="col-span-2 text-right text-white font-medium">
                        {moneyAED(line.quantity * line.unitCost)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Panel>
          </div>

          <div className="space-y-6">
            <div className="sticky top-8 space-y-6">
              <Panel title="Summary" subtitle="Stored totals for this purchase order" icon={<Calendar className="text-white/70" size={18} />}>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <div className="text-white/60">Subtotal</div>
                    <div className="text-white/80 font-medium">{moneyAED(totals.subtotal)}</div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-white/60">VAT %</div>
                    <input value={String(vatRate)} onChange={(e) => setVatRate(Number(e.target.value) || 0)} className="w-28 bg-[#171717] border border-white/5 rounded-xl px-4 h-11 text-sm text-white text-right outline-none focus:border-white/15" inputMode="decimal" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-white/60">VAT Total</div>
                    <div className="text-white/80 font-medium">{moneyAED(totals.vatTotal)}</div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-white/60">Shipping</div>
                    <input value={String(shippingFee)} onChange={(e) => setShippingFee(Number(e.target.value) || 0)} className="w-32 bg-[#171717] border border-white/5 rounded-xl px-4 h-11 text-sm text-white text-right outline-none focus:border-white/15" inputMode="decimal" />
                  </div>
                  <div className="border-t border-white/5 pt-4 flex items-center justify-between">
                    <div className="text-white/70 font-semibold">Total</div>
                    <div className="text-white font-bold text-xl">{moneyAED(totals.total)}</div>
                  </div>
                </div>
              </Panel>

              <Panel title="Branding" subtitle="Current company identity for PO documents" icon={<FileText className="text-white/70" size={18} />}>
                <div className="flex items-center gap-3 rounded-2xl border border-white/5 bg-black/20 px-4 py-4">
                  {logoUrl ? (
                    <img src={logoUrl} alt={`${companyName} logo`} className="h-14 w-14 rounded-xl object-contain bg-white p-2" />
                  ) : (
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/10 text-sm font-semibold text-white/70">
                      {companyName.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="truncate text-sm text-white/50">Purchase order issuer</div>
                    <div className="truncate text-base font-semibold text-white">{companyName}</div>
                  </div>
                </div>
              </Panel>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
