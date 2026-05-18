import {
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Area,
  AreaChart,
} from "recharts";
import SalesOverviewTooltip from "../components/SalesOverviewTooltip";
import { type ReportSalesOverviewPoint } from "../hooks/useReports";

interface SalesOverviewChartProps {
  data: ReportSalesOverviewPoint[];
  yTicks: number[];
}

function formatK(value: number) {
  if (!value) return "0k";
  return `${Math.round(value / 1000)}k`;
}

export default function SalesOverviewChart({ data, yTicks }: SalesOverviewChartProps) {
  return (
    <div className="h-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 16, left: 6, bottom: 0 }}
        >
          <defs>
            <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E90FF" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#1E90FF" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid
            stroke="#1E3A8A"
            strokeOpacity={0.4}
            strokeDasharray="2 4"
            vertical={true}
          />
          <XAxis
            dataKey="name"
            stroke="#A6A6A6"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 14 }}
          />
          <YAxis
            stroke="#A6A6A6"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 14 }}
            width={38}
            ticks={yTicks}
            domain={[0, 600000]}
            padding={{ bottom: 20 }}
            tickFormatter={formatK}
          />
          <Tooltip
            cursor={false}
            content={<SalesOverviewTooltip />}
          />
          <Area
            type="monotone"
            dataKey="sales"
            stroke="#1E90FF"
            fill="url(#salesGradient)"
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 5, fill: "#1E90FF", stroke: "#0B1220", strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}