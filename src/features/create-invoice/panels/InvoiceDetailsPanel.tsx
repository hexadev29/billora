// import { Link } from "react-router-dom";
import { Calendar, FileText } from "lucide-react";
import Panel from "../components/Panel";
import { currencyOptions, storeOptions } from "../data/createInvoiceOptions";
import type { InvoiceStatus } from "../types/createInvoice.types";
import { inputBase, labelBase } from "../components/formStyles";
import SelectInput from "../components/SelectInput";

type Props = {
  invoiceNo: string;
  onInvoiceNoChange: (value: string) => void;
  onRegenerateInvoiceNo: () => void;

  status: InvoiceStatus;
  onStatusChange: (value: InvoiceStatus) => void;

  store: string;
  onStoreChange: (value: string) => void;

  currency: string;
  onCurrencyChange: (value: string) => void;

  issueDate: string;
  onIssueDateChange: (value: string) => void;

  dueDate: string;
  onDueDateChange: (value: string) => void;

  paymentTerms: string;
  onPaymentTermsChange: (value: string) => void;

  onBanner: (message: string) => void;
};

export default function InvoiceDetailsPanel({
  invoiceNo,
  onInvoiceNoChange,
//   onRegenerateInvoiceNo,
  status,
  onStatusChange,
  store,
  onStoreChange,
  currency,
  onCurrencyChange,
  issueDate,
  onIssueDateChange,
  dueDate,
  onDueDateChange,
//   paymentTerms,
//   onPaymentTermsChange,
//   onBanner,
}: Props) {
  const statusOptions = [
    { label: "Draft", value: "draft" },
    { label: "Pending", value: "pending" },
    { label: "Paid", value: "paid" },
    { label: "Cancelled", value: "cancelled" },
  ];

  return (
    <Panel>
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center">
          <FileText className="text-white/70" size={18} />
        </div>
        <div>
          <div className="text-lg font-semibold text-white">Invoice Details</div>
          <div className="text-sm text-white/50">Core metadata used for numbering, due dates, and store tracking.</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-2">
          <div className={labelBase}>Invoice No</div>
          <input disabled value={invoiceNo} onChange={(e) => onInvoiceNoChange(e.target.value)} className={inputBase} placeholder="INV-2026-001" />
        </div>

        <div className="space-y-2">
          <div className={labelBase}>Status</div>
          <SelectInput value={status} onChange={(value) => onStatusChange(value as InvoiceStatus)} options={statusOptions} className="w-full" placeholder="Select status" />
        </div>

        <div className="space-y-2">
          <div className={labelBase}>Store</div>
          <SelectInput value={store} onChange={onStoreChange} options={[...storeOptions]} className="w-full" placeholder="Select store" />
        </div>

        <div className="space-y-2">
          <div className={labelBase}>
            <span className="inline-flex items-center gap-2">
              <Calendar size={16} className="text-white/50" /> Issue Date
            </span>
          </div>
          <input value={issueDate} onChange={(e) => onIssueDateChange(e.target.value)} type="date" className={inputBase + " scheme-dark"} />
        </div>

        <div className="space-y-2">
          <div className={labelBase}>
            <span className="inline-flex items-center gap-2">
              <Calendar size={16} className="text-white/50" /> Due Date
            </span>
          </div>
          <input value={dueDate} onChange={(e) => onDueDateChange(e.target.value)} type="date" className={inputBase + " scheme-dark"} />
        </div>

        <div className="space-y-2">
          <div className={labelBase}>Currency</div>
          <SelectInput value={currency} onChange={onCurrencyChange} options={[...currencyOptions]} className="w-full" placeholder="Select currency" />
        </div>
{/* 
        <div className="space-y-2 col-span-2">
          <div className={labelBase}>
            <span className="inline-flex items-center gap-2">
              <Building2 size={16} className="text-white/50" /> Payment Terms
            </span>
          </div>
          <input
            value={paymentTerms}
            onChange={(e) => onPaymentTermsChange(e.target.value)}
            className={inputBase}
            placeholder="Net 14 / Net 30 / Due on receipt"
          />
        </div>

        <div className="space-y-2">
          <div className={labelBase}>Quick Actions</div>
          <div className="flex items-center gap-2">
            <button
              className="flex-1 bg-white/5 hover:bg-white/10 text-white px-4 h-11 rounded-xl text-sm transition"
              onClick={() => {
                onRegenerateInvoiceNo();
                onBanner("Invoice number regenerated.");
              }}
            >
              Regenerate
            </button>
            <Link
            to="/app/invoices"
              className="flex-1 bg-white/5 hover:bg-white/10 text-white px-4 h-11 rounded-xl text-sm transition flex items-center justify-center"
            >
              View All
            </Link>
          </div>
        </div> */}
      </div>
    </Panel>
  );
}
