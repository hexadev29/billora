type TooltipPayloadItem = {
  value?: number | string;
  color?: string;
  dataKey?: string;
  payload?: Record<string, unknown>;
};

type CustomToolTipProps = {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string;
};

const CustomTooltip = ({ active, payload, label }: CustomToolTipProps) => {
  if (!active || !payload || !payload.length) return null;

  const sales = payload.find((p) => p.dataKey === "sales");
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
      <p className="text-sm text-white mb-2 font-medium">
        {label}
      </p>

      <div className="space-y-1 text-sm">
        <div className="flex items-center justify-between gap-6">
          <span className="text-green-400">Profit</span>
          <span className="text-white font-medium">
            AED {typeof profit?.value === "number" ? profit.value.toLocaleString() : profit?.value ?? 0}

          </span>
        </div>

        <div className="flex items-center justify-between gap-6">
          <span className="text-blue-400">Sales</span>
          <span className="text-white font-medium">
            AED {typeof sales?.value === "number" ? sales.value.toLocaleString() : sales?.value ?? 0}
          </span>
        </div>
      </div>
    </div>
  );
};

export default CustomTooltip;