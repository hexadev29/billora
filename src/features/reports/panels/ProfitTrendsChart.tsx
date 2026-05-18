import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import ProfitTrendsTooltip from "../components/ProfitTrendsTooltip";
import { type ReportProfitTrendPoint } from "../hooks/useReports";

interface ProfitTrendsChartProps {
  data: ReportProfitTrendPoint[];
}

export default function ProfitTrendsChart({ data }: ProfitTrendsChartProps) {
  return (
    <div className="h-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="month" stroke="#6B7280" />
          <YAxis stroke="#6B7280" />
          <Tooltip
            cursor={{ fill: "#242424" }}
            content={<ProfitTrendsTooltip />}
          />
          <Bar dataKey="profit" fill="#22C55E" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}