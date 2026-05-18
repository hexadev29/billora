import { type LedgerEntry } from "../../types/ledger.type";
import LedgerRow from "./LedgerRow";

interface Props {
  data: LedgerEntry[];
  totalEntries: number;
}

export default function LedgerTable({ data, totalEntries }: Props) {
  return (
    <div className="bg-[#141414] border border-white/5 rounded-2xl overflow-hidden">
      <div className="max-h-125 overflow-y-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-black/40 text-white/50 sticky top-0 text-base">
            <tr>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Product Code</th>
              <th className="px-6 py-4">Product Name</th>
              <th className="px-6 py-4">Movement Type</th>
              <th className="px-6 py-4 text-right">Quantity</th>
              <th className="px-6 py-4">Source/Reference</th>
              <th className="px-6 py-4">Store</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-white/5">
            {data.map((entry) => (
              <LedgerRow key={entry.id} entry={entry} />
            ))}
          </tbody>
        </table>
        <div className="border-t border-white/5 px-5 py-4 flex items-center justify-between">
                {/*Left*/}
                <div className="text-sm text-white/50">Showing {data.length} of {totalEntries} Data</div>

                {/*Right Pagination*/}
                <div className="flex items-center gap-3">
                    <div className="px-3 py-1.5 text-sm rounded-lg bg-[#1A1A1A] text-white/60 hover:text-white transition cursor-pointer">Previous</div>
                    <button className="w-8 h-8 rounded-lg bg-white/90 text-black text-sm flex items-center justify-center cursor-pointer">1</button>
                    <div className="px-3 py-1.5 text-sm rounded-lg bg-[#1A1A1A] text-white/60 hover:text-white transition cursor-pointer">Next</div>
                </div>
            </div>
      </div>
    </div>
  );
}