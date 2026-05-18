type SalesTooltipPayloadItem = {
  value?: number | string;
  dataKey?: string;
};

type SalesOverviewTooltipProps = {
  active?: boolean;
  payload?: SalesTooltipPayloadItem[];
  label?: string;
};

const SalesOverviewTooltip = ({ active, payload, label }: SalesOverviewTooltipProps) => {
  if (!active || !payload || !payload.length) return null;

  const sales = payload.find((p) => p.dataKey === "sales");

  return (
    <div
      className="
        bg-[#171717]
        border border-white/10
        rounded-xl
        px-4 py-3
        shadow-xl
      "
    >
      <p className="text-sm text-white mb-2 font-medium">{label}</p>

      <div className="space-y-1 text-sm">
        <div className="flex items-center justify-between gap-6">
          <span className="text-blue-400">Sales</span>
          <span className="text-white font-medium">
            AED {typeof sales?.value === "number" ? sales.value.toLocaleString("en-AE") : sales?.value ?? 0}
          </span>
        </div>
      </div>
    </div>
  );
};

export default SalesOverviewTooltip;
