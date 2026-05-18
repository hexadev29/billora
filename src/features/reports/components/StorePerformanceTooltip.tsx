type StorePerformancePayloadItem = {
  value?: number | string;
  payload?: {
    name?: string;
  };
};

type StorePerformanceTooltipProps = {
  active?: boolean;
  payload?: StorePerformancePayloadItem[];
  total: number;
};

const StorePerformanceTooltip = ({ active, payload, total }: StorePerformanceTooltipProps) => {
  if (!active || !payload || !payload.length) return null;

  const point = payload[0];
  const name = point?.payload?.name;
  const value = point?.value;
  const percent = total > 0 && typeof value === "number" ? Math.round((value / total) * 100) : 0;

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
      <p className="text-sm text-white mb-2 font-medium">{name}</p>

      <div className="space-y-1 text-sm">
        <div className="flex items-center justify-between gap-6">
          <span className="text-white/70">Share</span>
          <span className="text-white font-medium tabular-nums">{percent}%</span>
        </div>
      </div>
    </div>
  );
};

export default StorePerformanceTooltip;
