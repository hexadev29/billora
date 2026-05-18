import { AlertTriangle, Loader2, Trash2 } from "lucide-react";

type DeletePurchaseOrderModalProps = {
  isOpen: boolean;
  poNumber: string;
  isDeleting: boolean;
  errorMessage?: string | null;
  onCancel: () => void;
  onConfirm: () => void;
};

export default function DeletePurchaseOrderModal({
  isOpen,
  poNumber,
  isDeleting,
  errorMessage,
  onCancel,
  onConfirm,
}: DeletePurchaseOrderModalProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
      <div className="w-full max-w-md bg-[#141414] border border-white/10 rounded-2xl shadow-2xl">
        <div className="px-6 pt-6 pb-4 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#321318] text-red-400 flex items-center justify-center">
              <AlertTriangle size={18} />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Delete Purchase Order</h3>
              <p className="text-sm text-white/50">This action cannot be undone.</p>
            </div>
          </div>
        </div>

        <div className="px-6 py-5">
          <p className="text-sm text-white/80 leading-relaxed">
            Are you sure you want to delete
            <span className="font-semibold text-white"> {poNumber}</span>?
          </p>

          {errorMessage ? (
            <div className="mt-4 bg-[#321318] border border-red-500/20 rounded-xl px-3 py-2 text-sm text-red-300">
              {errorMessage}
            </div>
          ) : null}
        </div>

        <div className="px-6 pb-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={isDeleting}
            className="px-4 h-10 rounded-xl bg-[#1F1F1F] border border-white/10 text-white/70 hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={isDeleting}
            className="px-4 h-10 rounded-xl bg-[#321318] border border-red-500/30 text-red-300 hover:bg-red-600/20 transition-all flex items-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isDeleting ? <Loader2 size={16} className="animate-spin" /> : <Trash2 size={16} />}
            {isDeleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}
