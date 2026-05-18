import { type Invoice } from "../../types/invoices.type";
import { FileText, CalendarDays, Eye, Printer, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { exportInvoicePdf } from "../../documents/pdf/exportDocuments";

interface Props {
  invoice: Invoice;
  isDeleting: boolean;
  onDelete: () => void;
}

export default function InvoiceRow({ invoice, isDeleting, onDelete }: Props) {
  const navigate = useNavigate();
  const statusStyles = {
    paid: "bg-green-500/10 text-green-400",
    pending: "bg-yellow-500/10 text-yellow-400",
    overdue: "bg-red-500/10 text-red-400",
  };

  return (
    <div
      className="
        grid
        grid-cols-[1.4fr_2.2fr_1.2fr_1.3fr_1.2fr_1fr_0.8fr]
        items-center
        px-6 py-5
        border-b border-white/5
        hover:bg-white/5
        transition
      "
    >

      {/* Invoice No */}
      <div className="flex items-center gap-4 pr-4">
        <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center">
          <FileText size={18} className="text-white/60" />
        </div>
        <span className="text-[#878787] font-medium cursor-pointer">
          {invoice.invoiceNo}
        </span>
      </div>

      {/* Customer */}
      <div className="font-semibold text-white truncate pl-4">
        {invoice.customer}
      </div>

      {/* Total */}
      <div className="text-right font-semibold tabular-nums pr-4">
        AED {invoice.total.toLocaleString("en-AE", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}

      </div>

      {/* Date */}
      <div className="flex items-center gap-2 text-white/60 pl-4">
        <CalendarDays size={16} />
        {invoice.date}
      </div>

      {/* Store */}
      <div>
        <span className="px-3 py-1 rounded-full bg-white/5 text-white/70 text-xs">
          {invoice.store}
        </span>
      </div>

      {/* Status */}
      <div className="pl-4">
        <span className={`px-3 py-1 rounded-full text-xs ${statusStyles[invoice.status]}`}>
          {invoice.status}
        </span>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-center gap-4 text-white/60">
        <button
          type="button"
          onClick={() => navigate(`/app/invoices/${invoice.invoiceNo}`)}
          className="hover:text-white cursor-pointer transition"
          aria-label={`Open ${invoice.invoiceNo}`}
        >
          <Eye size={18} />
        </button>
        <button
          type="button"
          onClick={() => {
            void exportInvoicePdf(invoice.invoiceNo);
          }}
          className="hover:text-white cursor-pointer transition"
          aria-label={`Download ${invoice.invoiceNo} PDF`}
        >
          <Printer size={18} />
        </button>
        <button
          type="button"
          onClick={onDelete}
          disabled={isDeleting}
          className="hover:text-red-400 cursor-pointer transition disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label={`Delete ${invoice.invoiceNo}`}
        >
          <Trash2 size={18} />
        </button>
      </div>

    </div>
  );
}
