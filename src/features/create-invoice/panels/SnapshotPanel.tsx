import Panel from "../components/Panel";
import { useCompanyBranding } from "../../settings/hooks/useCompanyBranding";

type Props = {
  invoiceNo: string;
  customerName: string;
  store: string;
  issueDate: string;
  dueDate: string;
  canSubmit: boolean;
  onSubmit: () => void;
  isSaving: boolean;
};

function storeLabel(store: string) {
  if (store === "dubai_main") return "Dubai Main";
  if (store === "abu_dhabi") return "Abu Dhabi";
  return "Sharjah";
}

export default function SnapshotPanel({
  invoiceNo,
  customerName,
  store,
  issueDate,
  dueDate,
  canSubmit,
  onSubmit,
  isSaving,
}: Props) {
  const { companyName, logoUrl } = useCompanyBranding();

  return (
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
          <div className="text-white/80 font-medium">{invoiceNo || "-"}</div>
        </div>
        <div className="flex items-center justify-between">
          <div className="text-white/60">Customer</div>
          <div className="text-white/80 font-medium truncate max-w-45">{customerName || "-"}</div>
        </div>
        <div className="flex items-center justify-between">
          <div className="text-white/60">Store</div>
          <div className="text-white/80 font-medium">{storeLabel(store)}</div>
        </div>
        <div className="flex items-center justify-between">
          <div className="text-white/60">Issue</div>
          <div className="text-white/80 font-medium">{issueDate}</div>
        </div>
        <div className="flex items-center justify-between">
          <div className="text-white/60">Due</div>
          <div className="text-white/80 font-medium">{dueDate}</div>
        </div>
      </div>

      <div className="mt-5 flex items-center gap-3">
        <button
          onClick={onSubmit}
          disabled={!canSubmit}
          className={
            "flex-1 px-4 h-11 rounded-xl text-sm transition " +
            (canSubmit ? "bg-white/90 text-black hover:bg-white/60" : "bg-white/20 text-white/50 cursor-not-allowed")
          }
        >
          {isSaving ? "Saving..." : "Create"}
        </button>
      </div>

      <div className="mt-4 text-xs text-white/40">Invoice lines are saved with per-line selling price and tax details.</div>
    </Panel>
  );
}
