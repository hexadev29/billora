type ProfitTooltipPayloadItem = {
  value?: number | string;
  dataKey?: string;
};

type ProfitTrendsTooltipProps = {
  active?: boolean;
  payload?: ProfitTooltipPayloadItem[];
  label?: string;
};

const ProfitTrendsTooltip = ({ active, payload, label }: ProfitTrendsTooltipProps) => {
  if (!active || !payload || !payload.length) return null;

  const profit = payload.find((p) => p.dataKey === "profit");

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
          <span className="text-green-400">Profit</span>
          <span className="text-white font-medium">
            AED{" "}
            {typeof profit?.value === "number"
              ? profit.value.toLocaleString("en-AE")
              : profit?.value ?? 0}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProfitTrendsTooltip;
