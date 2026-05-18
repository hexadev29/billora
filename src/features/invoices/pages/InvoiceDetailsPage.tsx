import {
  ArrowLeft,
  Calendar,
  Eye,
  FileText,
  Printer,
  Receipt,
  User,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Panel from "../../create-invoice/components/Panel";
import { inputBase, labelBase, textareaBase } from "../../create-invoice/components/formStyles";
import { formatMoneyAED } from "../../create-invoice/hooks/useCreateInvoiceForm";
import SelectInput from "../../create-invoice/components/SelectInput";
import type { InvoiceStatus } from "../../create-invoice/types/createInvoice.types";
import { exportInvoicePdf } from "../../documents/pdf/exportDocuments";
import { useCompanyBranding } from "../../settings/hooks/useCompanyBranding";
import { useInvoiceDetails } from "../hooks/useInvoiceDetails";

function readOnlyInputClassName(extraClassName = "") {
  return `${inputBase} ${extraClassName} cursor-default bg-[#171717]/80`.trim();
}

export default function InvoiceDetailsPage() {
  const navigate = useNavigate();
  const { companyName, logoUrl } = useCompanyBranding();
  const {
    banner,
    invoice,
    isLoading,
    isSaving,
    status,
    setStatus,
    currency,
    setCurrency,
    issueDate,
    setIssueDate,
    dueDate,
    setDueDate,
    paymentTerms,
    setPaymentTerms,
    customerName,
    setCustomerName,
    customerEmail,
    setCustomerEmail,
    customerPhone,
    setCustomerPhone,
    customerTRN,
    setCustomerTRN,
    billingAddress,
    setBillingAddress,
    notes,
    setNotes,
    internalNotes,
    setInternalNotes,
    shippingFee,
    setShippingFee,
    invoiceDiscountRate,
    setInvoiceDiscountRate,
    lineSummaries,
    totals,
    updateLine,
    saveInvoice,
  } = useInvoiceDetails();

  const statusOptions = [
    { label: "Draft", value: "draft" },
    { label: "Pending", value: "pending" },
    { label: "Paid", value: "paid" },
    { label: "Cancelled", value: "cancelled" },
  ];

  const currencyOptions = [{ label: "AED", value: "AED" }];

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-white">Invoice Details</h1>
          <p className="text-[#878787] font-semibold mt-1">
            Review a saved invoice with the same structure used during invoice creation.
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
            to="/app/invoices"
            className="flex items-center gap-2 bg-[#1F1F1F] hover:bg-[#2A2A2A] border border-white/5 px-4 py-2 rounded-xl text-base transition-all"
          >
            <Receipt size={18} />
            Invoices
          </Link>

          <button
            onClick={() => {
              void saveInvoice();
            }}
            disabled={!invoice || isSaving}
            className={
              "flex items-center gap-2 px-4 py-2 rounded-xl text-base transition-all " +
              (!invoice || isSaving
                ? "bg-white/20 text-white/50 cursor-not-allowed"
                : "bg-white/90 text-black hover:bg-white/60")
            }
          >
            <FileText size={18} />
            {isSaving ? "Saving..." : "Save Invoice"}
          </button>

          <button
            onClick={() => {
              if (!invoice) return;
              void exportInvoicePdf(invoice.invoiceNo);
            }}
            disabled={!invoice}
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
          Loading invoice details...
        </div>
      ) : !invoice ? (
        <div className="bg-[#141414] border border-white/5 rounded-2xl p-10 text-center">
          <div className="text-base font-medium text-white">Invoice not available</div>
          <div className="mt-2 text-sm text-white/40">
            We could not load the requested invoice.
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2 space-y-6">
            <Panel>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center">
                  <FileText className="text-white/70" size={18} />
                </div>
                <div>
                  <div className="text-lg font-semibold text-white">Invoice Details</div>
                  <div className="text-sm text-white/50">
                    Core metadata used for numbering, due dates, and store tracking.
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <div className={labelBase}>Invoice No</div>
                  <input readOnly value={invoice.invoiceNo} className={readOnlyInputClassName()} />
                </div>

                <div className="space-y-2">
                  <div className={labelBase}>Status</div>
                  <SelectInput value={status} onChange={(value) => setStatus(value as InvoiceStatus)} options={statusOptions} />
                </div>

                <div className="space-y-2">
                  <div className={labelBase}>Store</div>
                  <input
                    readOnly
                    value={invoice.store?.name || "Not linked"}
                    className={readOnlyInputClassName()}
                  />
                </div>

                <div className="space-y-2">
                  <div className={labelBase}>
                    <span className="inline-flex items-center gap-2">
                      <Calendar size={16} className="text-white/50" /> Issue Date
                    </span>
                  </div>
                  <input value={issueDate} onChange={(e) => setIssueDate(e.target.value)} type="date" className={inputBase + " scheme-dark"} />
                </div>

                <div className="space-y-2">
                  <div className={labelBase}>
                    <span className="inline-flex items-center gap-2">
                      <Calendar size={16} className="text-white/50" /> Due Date
                    </span>
                  </div>
                  <input value={dueDate} onChange={(e) => setDueDate(e.target.value)} type="date" className={inputBase + " scheme-dark"} />
                </div>

                <div className="space-y-2">
                  <div className={labelBase}>Currency</div>
                  <SelectInput value={currency} onChange={setCurrency} options={currencyOptions} />
                </div>

                <div className="space-y-2 col-span-2">
                  <div className={labelBase}>Payment Terms</div>
                  <input value={paymentTerms} onChange={(e) => setPaymentTerms(e.target.value)} className={inputBase} />
                </div>

                <div className="space-y-2">
                  <div className={labelBase}>Store Code</div>
                  <input
                    readOnly
                    value={invoice.store?.code || "-"}
                    className={readOnlyInputClassName()}
                  />
                </div>
              </div>
            </Panel>

            <Panel>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center">
                  <User className="text-white/70" size={18} />
                </div>
                <div>
                  <div className="text-lg font-semibold text-white">Customer</div>
                  <div className="text-sm text-white/50">
                    Billing details saved with the invoice header and contact information.
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className={labelBase}>Customer Name</div>
                  <input value={customerName} onChange={(e) => setCustomerName(e.target.value)} className={inputBase} />
                </div>

                <div className="space-y-2">
                  <div className={labelBase}>TRN / VAT Number</div>
                  <input value={customerTRN} onChange={(e) => setCustomerTRN(e.target.value)} className={inputBase} />
                </div>

                <div className="space-y-2">
                  <div className={labelBase}>Email</div>
                  <input value={customerEmail} onChange={(e) => setCustomerEmail(e.target.value)} className={inputBase} />
                </div>

                <div className="space-y-2">
                  <div className={labelBase}>Phone</div>
                  <input value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} className={inputBase} />
                </div>

                <div className="space-y-2 col-span-2">
                  <div className={labelBase}>Billing Address</div>
                  <textarea
                    value={billingAddress}
                    onChange={(e) => setBillingAddress(e.target.value)}
                    className={`${textareaBase} min-h-24`}
                  />
                </div>
              </div>
            </Panel>

            <Panel>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center">
                  <Receipt className="text-white/70" size={18} />
                </div>
                <div>
                  <div className="text-lg font-semibold text-white">Line Items</div>
                  <div className="text-sm text-white/50">
                    Saved items, pricing, discounts, and VAT as recorded on the invoice.
                  </div>
                </div>
              </div>

              <div className="border border-white/5 rounded-2xl overflow-hidden">
                <div className="grid grid-cols-12 gap-3 px-4 py-3 bg-black/30 text-xs text-white/60">
                  <div className="col-span-2">Product Code</div>
                  <div className="col-span-4">Product Name</div>
                  <div className="col-span-1 text-right">Qty</div>
                  <div className="col-span-2 text-right">Unit (AED)</div>
                  <div className="col-span-1 text-right">Disc %</div>
                  <div className="col-span-1 text-right">VAT %</div>
                  <div className="col-span-1 text-right">Total</div>
                </div>

                <div className="divide-y divide-white/5">
                  {lineSummaries.map((line) => (
                    <div key={line.id} className="grid grid-cols-12 gap-3 px-4 py-3 items-center">
                      <div className="col-span-2">
                        <input value={line.sku || ""} onChange={(e) => updateLine(line.id, { sku: e.target.value || null })} className={inputBase} />
                      </div>

                      <div className="col-span-4">
                        <input value={line.description} onChange={(e) => updateLine(line.id, { description: e.target.value })} className={inputBase} />
                      </div>

                      <div className="col-span-1">
                        <input value={String(line.quantity)} onChange={(e) => updateLine(line.id, { quantity: Number(e.target.value) || 0 })} className={inputBase + " text-right"} inputMode="numeric" />
                      </div>

                      <div className="col-span-2">
                        <input value={String(line.unitPrice)} onChange={(e) => updateLine(line.id, { unitPrice: Number(e.target.value) || 0 })} className={inputBase + " text-right"} inputMode="decimal" />
                      </div>

                      <div className="col-span-1">
                        <input value={String(line.discountRate)} onChange={(e) => updateLine(line.id, { discountRate: Number(e.target.value) || 0 })} className={inputBase + " text-right"} inputMode="decimal" />
                      </div>

                      <div className="col-span-1">
                        <input value={String(line.taxRate)} onChange={(e) => updateLine(line.id, { taxRate: Number(e.target.value) || 0 })} className={inputBase + " text-right"} inputMode="decimal" />
                      </div>

                      <div className="col-span-1 text-right text-sm font-medium text-white/80">
                        {formatMoneyAED(line.computed.total)}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="px-4 py-4 bg-black/20 flex items-center justify-between">
                  <div className="text-sm text-white/50">
                    {lineSummaries.length} saved line{lineSummaries.length === 1 ? "" : "s"} on this invoice.
                  </div>
                  <div className="text-sm text-white/80 font-medium">
                    Subtotal: {formatMoneyAED(totals.subtotal)}
                  </div>
                </div>
              </div>
            </Panel>

            <Panel>
              <div className="text-lg font-semibold text-white mb-4">Notes</div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className={labelBase}>Customer Notes (Printed)</div>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className={`${textareaBase} min-h-30`}
                  />
                </div>

                <div className="space-y-2">
                  <div className={labelBase}>Internal Notes (Not Printed)</div>
                  <textarea
                    value={internalNotes}
                    onChange={(e) => setInternalNotes(e.target.value)}
                    className={`${textareaBase} min-h-30`}
                  />
                </div>
              </div>
            </Panel>
          </div>

          <div className="space-y-6">
            <div className="sticky top-8 space-y-6">
              <Panel>
                <div className="flex items-center justify-between mb-4">
                  <div className="text-lg font-semibold text-white">Summary</div>
                  <div className="text-sm text-white/50">{invoice.currency}</div>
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

                  <div className="flex items-center justify-between text-sm">
                    <div className="text-white/60">Invoice Discount</div>
                    <div className="text-white/80 font-medium">- {formatMoneyAED(totals.invoiceDiscount)}</div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 border-t border-white/5 pt-3">
                    <div className="space-y-2">
                      <div className={labelBase}>Discount %</div>
                      <input
                        value={String(invoiceDiscountRate)}
                        onChange={(e) => setInvoiceDiscountRate(Number(e.target.value) || 0)}
                        className={inputBase + " text-right"}
                        inputMode="decimal"
                      />
                    </div>

                    <div className="space-y-2">
                      <div className={labelBase}>Shipping (AED)</div>
                      <input
                        value={String(shippingFee)}
                        onChange={(e) => setShippingFee(Number(e.target.value) || 0)}
                        className={inputBase + " text-right"}
                        inputMode="decimal"
                      />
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

              <Panel>
                <div className="mb-5 flex items-center gap-3 rounded-2xl border border-white/5 bg-black/20 px-4 py-3">
                  {logoUrl ? (
                    <img src={logoUrl} alt={`${companyName} logo`} className="h-12 w-12 rounded-xl object-contain bg-white p-2" />
                  ) : (
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-sm font-semibold text-white/70">
                      {companyName.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="truncate text-sm text-white/50">Prepared by</div>
                    <div className="truncate text-base font-semibold text-white">{companyName}</div>
                  </div>
                </div>
                <div className="text-lg font-semibold text-white mb-4">Invoice Snapshot</div>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <div className="text-white/60">Invoice No</div>
                    <div className="text-white/80 font-medium">{invoice.invoiceNo}</div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-white/60">Customer</div>
                    <div className="text-white/80 font-medium truncate max-w-45">
                      {customerName || "-"}
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-white/60">Store</div>
                    <div className="text-white/80 font-medium">{invoice.store?.name || "Not linked"}</div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-white/60">Issue</div>
                    <div className="text-white/80 font-medium">{issueDate || "-"}</div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-white/60">Due</div>
                    <div className="text-white/80 font-medium">{dueDate || "-"}</div>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-3">
                  <Link
                    to={`/app/invoices/create`}
                    className="flex-1 px-4 h-11 rounded-xl text-sm transition bg-white/90 text-black hover:bg-white/60 flex items-center justify-center gap-2"
                  >
                    <Eye size={16} />
                    Create New Invoice
                  </Link>
                </div>

                <div className="mt-4 text-xs text-white/40">
                  Detail view is connected to the invoice API and ready for edit/save flow upgrades.
                </div>
              </Panel>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
