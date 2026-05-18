import { type Invoice } from "../../types/invoices.type";
import InvoiceRow from "./InvoicesRow";

interface Props {
  data: Invoice[];
  totalInvoices: number;
  deletingInvoiceNo: string | null;
  onDeleteInvoice: (invoice: Invoice) => void;
}

export default function InvoicesTable({
  data,
  totalInvoices,
  deletingInvoiceNo,
  onDeleteInvoice,
}: Props) {
  return (
    <div className="bg-[#141414] border border-white/5 rounded-2xl overflow-hidden">

      {/* HEADER */}
      <div
        className="
          grid
          grid-cols-[1.4fr_2.2fr_1.2fr_1.3fr_1.2fr_1fr_0.8fr]
          px-6 py-4
          bg-black/40
          text-white/50
          text-sm
          border-b border-white/5
        "
      >
        <div className="pr-4">Invoice No</div>
        <div className="pl-4">Customer Name</div>
        <div className="text-right pr-4">Total (AED)</div>
        <div className="pl-4">Date</div>
        <div>Store</div>
        <div className="pl-4">Status</div>
        <div className="text-center">Actions</div>
      </div>

      {data.map((invoice) => (
        <InvoiceRow
          key={invoice.id}
          invoice={invoice}
          isDeleting={deletingInvoiceNo === invoice.invoiceNo}
          onDelete={() => onDeleteInvoice(invoice)}
        />
      ))}

        <div className="border-t border-white/5 px-5 py-4 flex items-center justify-between">
            {/*Left*/}
            <div className="text-sm text-white/50">Showing {data.length} of {totalInvoices} Invoices</div>

            {/*Right Pagination*/}
            <div className="flex items-center gap-3">
                <div className="px-3 py-1.5 text-sm rounded-lg bg-[#1A1A1A] text-white/60 hover:text-white transition cursor-pointer">Previous</div>
                <button className="w-8 h-8 rounded-lg bg-white/90 text-black text-sm flex items-center justify-center cursor-pointer">1</button>
                <div className="px-3 py-1.5 text-sm rounded-lg bg-[#1A1A1A] text-white/60 hover:text-white transition cursor-pointer">Next</div>
            </div>
        </div>
    </div>
  );
}
