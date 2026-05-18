import { ArrowLeft, Receipt } from "lucide-react";

type Props = {
  canSubmit: boolean;
  onBack: () => void;
  onSubmit: () => void;
  isSaving: boolean;
};

export default function CreateInvoiceHeader({ canSubmit, onBack, onSubmit, isSaving }: Props) {
  return (
    <div className="flex items-start justify-between gap-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Create Invoice</h1>
        <p className="text-[#878787] font-semibold mt-1">
          Build a professional invoice with live totals, VAT, and structured line items.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onBack}
          className="flex items-center gap-2 bg-[#1F1F1F] hover:bg-[#2A2A2A] border border-white/5 px-4 py-2 rounded-xl text-base transition-all"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <button
          onClick={onSubmit}
          disabled={!canSubmit}
          className={
            "flex items-center gap-2 px-4 py-2 rounded-xl text-base transition-all " +
            (canSubmit ? "bg-white/90 text-black hover:bg-white/60" : "bg-white/20 text-white/50 cursor-not-allowed")
          }
        >
          <Receipt size={18} />
          {isSaving ? "Saving..." : "Create Invoice"}
        </button>
      </div>
    </div>
  );
}
