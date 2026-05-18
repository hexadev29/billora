import { type ReportTopSellingProduct } from "../hooks/useReports";

interface TopSellingProductsProps {
  products: ReportTopSellingProduct[];
}

export default function TopSellingProducts({ products }: TopSellingProductsProps) {
  if (products.length === 0) {
    return (
      <div className="rounded-2xl border border-white/5 bg-black/20 px-4 py-6 text-center text-sm text-white/40">
        No top-selling product data is available yet.
      </div>
    );
  }

  const max = Math.max(1, ...products.map((product) => product.value));

  return (
    <div className="space-y-5">
      {products.map((p, i) => (
        <div key={i} className="flex items-center gap-4">
          <div className="w-8 h-8 rounded-xl bg-black flex items-center justify-center text-white/60 font-semibold text-base">
            {i + 1}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-6">
              <span className="text-white font-semibold truncate">
                {p.name}
              </span>
              <span className="text-white/90 font-semibold tabular-nums whitespace-nowrap">
                AED {p.value.toLocaleString("en-AE")}
              </span>
            </div>

            <div className="mt-2 h-2.5 w-full rounded-full bg-white/5 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#1E90FF]"
                style={{ width: `${(p.value / max) * 100}%` }}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
