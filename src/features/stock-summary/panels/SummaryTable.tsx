import { type StockItem } from "../../types/stock.type";
import SummaryRow from "./SummaryRows";
import { ArrowUpDown } from "lucide-react";

interface Props {
  data: StockItem[];
  totalItems: number;
}

export default function StockTable({ data, totalItems }: Props) {
  return (
    <div className="bg-[#141414] border border-white/5 rounded-2xl overflow-hidden">
      <div className="max-h-130 overflow-y-auto overflow-x-hidden">

        <table className="w-full table-fixed text-sm">

          {/* HEADER */}
          <thead className="bg-black/40 text-white/50 sticky top-0 z-10 text-sm">
            <tr className="border-b border-white/5">

              <th className="px-6 py-4 w-[22%] text-left whitespace-nowrap">
                <div className="flex items-center gap-4">
                  {/* spacer to align with row icon */}
                  <span className="w-10" aria-hidden />
                  <div className="flex items-center gap-2 cursor-pointer">
                    Product Code
                    <ArrowUpDown size={14} />
                  </div>
                </div>
              </th>

              <th className="px-6 py-4 w-[24%] text-left whitespace-nowrap">
                <div className="flex items-center gap-2 cursor-pointer">
                  Product Name
                  <ArrowUpDown size={14} />
                </div>
              </th>

              <th className="px-6 py-4 w-[12%] text-left whitespace-nowrap">
                Category
              </th>

              <th className="px-6 py-4 w-[10%] text-center whitespace-nowrap">
                <div className="flex items-center justify-center gap-2 cursor-pointer">
                  Available
                  <ArrowUpDown size={14} />
                </div>
              </th>

              <th className="px-6 py-4 w-[10%] text-center whitespace-nowrap">
                Reserved
              </th>

              <th className="px-6 py-4 w-[14%] text-right whitespace-nowrap">
                <div className="flex items-center justify-end gap-2 cursor-pointer">
                  Stock Value (AED)
                  <ArrowUpDown size={14} />
                </div>
              </th>

              <th className="px-6 py-4 w-[8%] text-center whitespace-nowrap">
                Status
              </th>

            </tr>
          </thead>

          {/* BODY */}
          <tbody className="divide-y divide-white/5">
            {data.map((item) => (
              <SummaryRow key={item.id} item={item} />
            ))}
          </tbody>

        </table>

        {/* FOOTER */}
        <div className="border-t border-white/5 px-6 py-4 flex items-center justify-between bg-[#141414]">
          <div className="text-sm text-white/50">
            Showing {data.length} of {totalItems} Data
          </div>

          <div className="flex items-center gap-3">
            <div className="px-3 py-1.5 text-sm rounded-lg bg-[#1A1A1A] text-white/60 hover:text-white transition cursor-pointer">
              Previous
            </div>
            <button className="w-8 h-8 rounded-lg bg-white/90 text-black text-sm flex items-center justify-center cursor-pointer">
              1
            </button>
            <div className="px-3 py-1.5 text-sm rounded-lg bg-[#1A1A1A] text-white/60 hover:text-white transition cursor-pointer">
              Next
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}